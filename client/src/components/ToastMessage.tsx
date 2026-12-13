import {
  Alert,
  AlertActionCloseButton,
  AlertGroup,
  AlertVariant,
} from '@patternfly/react-core'

interface ToastMessageProps {
  message: string
  variant: AlertVariant
  onClose: () => void
}

function ToastMessage({ message, variant, onClose }: ToastMessageProps) {
  return (
    <AlertGroup isToast isLiveRegion>
      <Alert
        variant={variant}
        title={message}
        timeout={5000}
        onTimeout={onClose}
        actionClose={<AlertActionCloseButton title="Close notification" onClose={onClose} />}
      />
    </AlertGroup>
  )
}

export default ToastMessage
