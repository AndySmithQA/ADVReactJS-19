import { useActionState, useContext } from 'react'
import { CartContext } from '../context/cart'
import CheckoutItem from '../components/CheckoutItem'
import SubmitButton from '../components/SubmitButton'
import styles from './CheckoutPage.module.css'

const CheckoutPage = () => {
  const { itemIds, getItemById, calculateTotal } = useContext(CartContext)
  const isCartEmpty = !itemIds.length

  // React 19: useActionState to handle checkout form
  const handleCheckout = async (_prevState, formData) => {
    if (isCartEmpty) {
      return { status: 'error', message: 'Add items to your cart first.' }
    }

    const name = formData.get('name')?.trim() || 'friend'
    const email = formData.get('email')?.trim()
    const address = formData.get('address')?.trim()

    // simulate processing
    await new Promise((resolve) => setTimeout(resolve, 400))

    if (!email || !address) {
      return { status: 'error', message: 'Please provide email and address.' }
    }

    return { status: 'success', message: `Thanks, ${name}! Your order is on its way.` }
  }

  const [state, formAction] = useActionState(handleCheckout, { status: null, message: '' })

  return (
    <div>
      <h1 className={styles.header}>Checkout</h1>
      <div className={styles['items-wrapper']}>
        {isCartEmpty ?
          <p>Your cart is empty!</p>
          : <>{itemIds.map((id) => <CheckoutItem {...getItemById(id)} key={id} />)}</>
        }
      </div>
      <p className={styles.total}><b>Total: </b>£{calculateTotal().toFixed(2)}</p>

      {!isCartEmpty && (
        <form className={styles.form} action={formAction}>
          <div className={styles.row}>
            <label className={styles.label}>
              Name
              <input name="name" type="text" placeholder="Jane Doe" />
            </label>
            <label className={styles.label}>
              Email
              <input name="email" type="email" placeholder="jane@example.com" required />
            </label>
          </div>
          <label className={styles.label}>
            Address
            <textarea name="address" rows={3} placeholder="123 Green St, London" required />
          </label>

          {state.message && (
            <p className={state.status === 'success' ? styles.success : styles.error}>{state.message}</p>
          )}

          <SubmitButton className={styles['checkout-button']}>
            Place order
          </SubmitButton>
        </form>
      )}
    </div>
  )
}

export default CheckoutPage
