import { Access } from 'payload'

export const isDocumentOwner: Access = ({ req: { user } }) => {
  if (user?.role === 'admin') {
    return true
  }

  return {
    id: {
      equals: user?.id,
    },
  }
}
