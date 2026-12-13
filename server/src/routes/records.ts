import { Router, type Request, type Response } from 'express'
import { ObjectId, type Collection, type Db, type WithId } from 'mongodb'

type RecordDocument = Record<string, string | Date | ObjectId>

// All three resources share the collection selected in Atlas.
function getCollection(db: Db, resource: string): Collection<RecordDocument> | undefined {
  if (resource === 'meetings' || resource === 'work-entries' || resource === 'tasks') {
    return db.collection('Internship_data')
  }
  return undefined
}

function requiredText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function buildDocument(resource: string, body: Record<string, unknown>): RecordDocument | undefined {
  // Build only approved fields so unknown request data never reaches MongoDB.
  if (resource === 'meetings') {
    if (!requiredText(body.title) || !requiredText(body.meetingDate) || !requiredText(body.participants)) return
    return {
      title: body.title.trim(),
      meetingDate: body.meetingDate,
      participants: body.participants.trim(),
      discussion: typeof body.discussion === 'string' ? body.discussion.trim() : '',
      outcome: typeof body.outcome === 'string' ? body.outcome.trim() : '',
    }
  }

  if (resource === 'work-entries') {
    if (!requiredText(body.title) || !requiredText(body.workDate) || !requiredText(body.activity)) return
    if (body.status !== 'in_progress' && body.status !== 'done') return
    return {
      title: body.title.trim(),
      workDate: body.workDate,
      status: body.status,
      activity: body.activity.trim(),
      approach: typeof body.approach === 'string' ? body.approach.trim() : '',
      result: typeof body.result === 'string' ? body.result.trim() : '',
    }
  }

  if (resource === 'tasks') {
    if (!requiredText(body.title) || !requiredText(body.deadline)) return
    if (body.status !== 'planned' && body.status !== 'done') return
    return {
      title: body.title.trim(),
      details: typeof body.details === 'string' ? body.details.trim() : '',
      deadline: body.deadline,
      status: body.status,
    }
  }
}

function toResponse(document: WithId<RecordDocument>) {
  // Expose a frontend-friendly id while hiding MongoDB's internal _id.
  const { _id, createdAt, updatedAt, recordType: _recordType, ...fields } = document
  return {
    ...fields,
    id: String(_id),
    createdAt: createdAt instanceof Date ? createdAt.toISOString() : createdAt,
    updatedAt: updatedAt instanceof Date ? updatedAt.toISOString() : updatedAt,
  }
}

export function createRecordsRouter(getDb: () => Db) {
  const router = Router()

  router.get('/:resource', async (request: Request, response: Response) => {
    // Filter by recordType because the resources share Internship_data.
    const resource = Array.isArray(request.params.resource) ? request.params.resource[0] : request.params.resource
    const collection = getCollection(getDb(), resource)
    if (!collection) {
      response.status(404).json({ error: { code: 'NOT_FOUND', message: 'Unknown resource' } })
      return
    }

    const documents = await collection.find({ recordType: resource }).sort({ createdAt: -1 }).toArray()
    response.json({ items: documents.map(toResponse) })
  })

  router.post('/:resource', async (request: Request, response: Response) => {
    const resource = Array.isArray(request.params.resource) ? request.params.resource[0] : request.params.resource
    const collection = getCollection(getDb(), resource)
    if (!collection) {
      response.status(404).json({ error: { code: 'NOT_FOUND', message: 'Unknown resource' } })
      return
    }

    const document = buildDocument(resource, request.body as Record<string, unknown>)
    if (!document) {
      response.status(400).json({ error: { code: 'INVALID_INPUT', message: 'Required fields are invalid' } })
      return
    }

    const now = new Date()
    // Store timestamps on every document for ordering and future updates.
    const result = await collection.insertOne({ ...document, recordType: resource, createdAt: now, updatedAt: now })
    const saved = await collection.findOne({ _id: result.insertedId })
    const responseDocument = saved ?? ({ ...document, _id: result.insertedId, createdAt: now, updatedAt: now } as WithId<RecordDocument>)
    console.log('Saved ' + resource + ' in Internship_data: ' + result.insertedId.toString())
    response.status(201).json({ item: toResponse(responseDocument) })
  })

  router.delete('/:resource/:id', async (request: Request, response: Response) => {
    const resource = Array.isArray(request.params.resource) ? request.params.resource[0] : request.params.resource
    const id = Array.isArray(request.params.id) ? request.params.id[0] : request.params.id
    const collection = getCollection(getDb(), resource)
    if (!collection) {
      response.status(404).json({ error: { code: 'NOT_FOUND', message: 'Unknown resource' } })
      return
    }
    if (!ObjectId.isValid(id)) {
      response.status(400).json({ error: { code: 'INVALID_ID', message: 'Invalid record ID' } })
      return
    }

    const result = await collection.deleteOne({ _id: new ObjectId(id), recordType: resource })
    if (result.deletedCount === 0) {
      response.status(404).json({ error: { code: 'NOT_FOUND', message: 'Record not found' } })
      return
    }

    console.log('Deleted ' + resource + ' from Internship_data: ' + id)
    response.status(204).send()
  })

  return router
}
