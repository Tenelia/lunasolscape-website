import { FieldAccess } from 'payload'

export const customerOnlyFieldAccess: FieldAccess = ({ req: { user } }) => {
  return user?.role === 'customer' || user?.role === 'admin'
}
