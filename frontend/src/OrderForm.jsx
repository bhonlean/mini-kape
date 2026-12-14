import { useState } from 'react'

function OrderForm({ product, apiUrl, onBack }) {
    const [form, setForm] = useState({ customer_name: '', phone: '', address: '', quantity: 1 })
    const [sending, setSending] = useState(false)
    const [error, setError] = useState('')
    const [order, setOrder] = useState(null)

    function handleChange(event) {
        const { name, value } = event.target
        setForm({ ...form, [name]: value })
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setSending(true)
        setError('')

        try {
            const response = await fetch(`${apiUrl}/orders/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, product: product.id }),
            })
            if (!response.ok) throw new Error('Order failed')
            setOrder(await response.json())
        } catch {
            setError('Could not place your order. Check your details and try again.')
        } finally {
            setSending(false)
        }
    }

    if (order) {
        return (
            <section className="panel">
                <h2>Thank you, {order.customer_name}!</h2>
                <p>Order #{order.id} is {order.status}.</p>
                <p>Total: ₱{order.total}</p>
                <button onClick={onBack}>Back to menu</button>
            </section>
        )
    }

    return (
        <form className="panel" onSubmit={handleSubmit}>
            <h2>{product.name}</h2>
            <p>₱{product.price} each</p>

            <label>
                Name
                <input name="customer_name" value={form.customer_name} onChange={handleChange} maxLength="100" required />
            </label>
            <label>
                Phone
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} maxLength="20" required />
            </label>
            <label>
                Address
                <textarea name="address" value={form.address} onChange={handleChange} required />
            </label>
            <label>
                Quantity
                <input name="quantity" type="number" min="1" max="20" value={form.quantity} onChange={handleChange} required />
            </label>

            {error && <p role="alert">{error}</p>}

            <button type="submit" disabled={sending}>
                {sending ? 'Sending...' : 'Place order'}
            </button>
            <button type="button" onClick={onBack}>Cancel</button>
        </form>
    )
}

export default OrderForm