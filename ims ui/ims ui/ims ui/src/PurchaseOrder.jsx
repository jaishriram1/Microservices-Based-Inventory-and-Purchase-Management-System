
import { useEffect, useState } from 'react'

function PurchaseOrder({ onBack }) {
  const [vendors, setVendors] = useState([])
  const [categories, setCategories] = useState([])

  const [selectedVendor, setSelectedVendor] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedUnit, setSelectedUnit] = useState('')

  const [availableCategories, setAvailableCategories] = useState([])
  const [materialTypes, setMaterialTypes] = useState([])
  const [units, setUnits] = useState([])

  const [brandName, setBrandName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [purchaseAmount, setPurchaseAmount] = useState('')
  const [purchaseDate, setPurchaseDate] = useState('')

  const [message, setMessage] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const [purchaseId, setPurchaseId] = useState('')
  const [transactionId, setTransactionId] = useState('')

  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetch('http://localhost:8081/vendors')
      .then(response => response.json())
      .then(data => setVendors(data))
      .catch(error => {
        console.error('Error loading vendors:', error)
        setMessage('Unable to load vendors.')
      })

    fetch('http://localhost:8081/categories')
      .then(response => response.json())
      .then(data => setCategories(data))
      .catch(error => {
        console.error('Error loading categories:', error)
        setMessage('Unable to load categories.')
      })
  }, [])

  const handleVendorChange = (event) => {
    const vendor = event.target.value

    setSelectedVendor(vendor)
    setErrors(prev => ({
      ...prev,
      vendor: ''
    }))

    if (!vendor) {
      setSelectedCategory('')
      setSelectedType('')
      setSelectedUnit('')

      setAvailableCategories([])
      setMaterialTypes([])
      setUnits([])

      setErrors(prev => ({
        ...prev,
        category: '',
        type: '',
        unit: ''
      }))
    } else {
      setAvailableCategories(categories)
    }
  }

  const handleCategoryChange = (event) => {
    const categoryId = event.target.value

    setSelectedCategory(categoryId)
    setSelectedType('')
    setSelectedUnit('')

    setMaterialTypes([])
    setUnits([])

    setErrors(prev => ({
      ...prev,
      category: '',
      type: '',
      unit: ''
    }))

    if (!categoryId) {
      return
    }

    const purchaseData = {
      materialCategoryId: categoryId
    }

    fetch('http://localhost:8081/getUnitAndTypeList', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(purchaseData)
    })
      .then(response => response.json())
      .then(data => {
        setMaterialTypes(data.materialTypeList || [])
        setUnits(data.unitList || [])
      })
      .catch(error => {
        console.error('Error loading material types and units:', error)
        setMessage('Unable to load material types and units.')
      })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    setMessage('')

    const newErrors = {}

    if (!selectedVendor) {
      newErrors.vendor = 'Please select a vendor.'
    }

    if (!selectedCategory) {
      newErrors.category = 'Please select a material category.'
    }

    if (!selectedType) {
      newErrors.type = 'Please select a material type.'
    }

    if (!brandName.trim()) {
      newErrors.brand = 'Please enter a brand name.'
    }

    if (!selectedUnit) {
      newErrors.unit = 'Please select a unit.'
    }

    if (!quantity) {
      newErrors.quantity = 'Please enter a quantity.'
    }

    if (!purchaseAmount) {
      newErrors.amount = 'Please enter the purchase amount.'
    }

    if (!purchaseDate) {
      newErrors.date = 'Please select a purchase date.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    const purchaseData = {
      vendorName: selectedVendor,
      materialCategoryId: selectedCategory,
      materialTypeId: selectedType,
      brandName: brandName,
      unitId: selectedUnit,
      quantity: Number(quantity),
      purchaseAmount: Number(purchaseAmount),
      purchaseDate: purchaseDate
    }

    console.log('Sending purchase:', purchaseData)

    fetch('http://localhost:8081/addPurchaseDetail', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(purchaseData)
    })
      .then(response => response.json())
      .then(data => {
        console.log('Purchase response:', data)

        if (data.status === 'SUCCESS') {
          setPurchaseId(data.purchase.purchaseId)
          setTransactionId(data.purchase.transactionId)

          // Clear the form
          setSelectedVendor('')
          setSelectedCategory('')
          setSelectedType('')
          setSelectedUnit('')

          setBrandName('')
          setQuantity('')
          setPurchaseAmount('')
          setPurchaseDate('')

          // Clear dependent dropdowns
          setAvailableCategories([])
          setMaterialTypes([])
          setUnits([])

          // Clear validation errors
          setErrors({})

          // Show success popup
          setShowSuccess(true)
        } else {
          setMessage(data.message || 'Purchase could not be added.')
        }
      })
      .catch(error => {
        console.error('Error adding purchase:', error)
        setMessage('Error adding purchase.')
      })
  }

  return (
    <div className="app">

      <header className="header">
        <h1>Glory Textiles</h1>
        <h2>Inventory Management System</h2>
      </header>

      <main className="main">

        <div className="card">

          <h1>Enter Purchase Order</h1>

          <form className="form" onSubmit={handleSubmit}>

            <div className="form-field">
              <label>Vendor</label>

            <select
              value={selectedVendor}
              onChange={handleVendorChange}
            >
              <option value="">Select Vendor</option>

              {vendors.map((vendor, index) => (
                <option
                  key={index}
                  value={vendor.vendorName}
                >
                  {vendor.vendorName}
                </option>
              ))}
            </select>

              {errors.vendor && (
              <span className="field-error">
                {errors.vendor}
              </span>
              )}
            </div>


            <div className="form-field">
              <label>Material Category</label>

            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
            >
              <option value="">Select Category</option>

              {availableCategories.map((category, index) => (
                <option
                  key={index}
                  value={category.categoryId}
                >
                  {category.categoryName}
                </option>
              ))}
            </select>

              {errors.category && (
              <span className="field-error">
                {errors.category}
              </span>
              )}
            </div>


            <div className="form-field">
              <label>Material Type</label>

            <select
              value={selectedType}
              onChange={event => {
                setSelectedType(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  type: ''
                }))
              }}
            >
              <option value="">Select Material Type</option>

              {materialTypes.map((type, index) => (
                <option
                  key={index}
                  value={type.typeId}
                >
                  {type.typeName}
                </option>
              ))}
            </select>

              {errors.type && (
              <span className="field-error">
                {errors.type}
              </span>
              )}
            </div>


            <div className="form-field">
              <label>Brand Name</label>

            <input
              type="text"
              value={brandName}
              onChange={event => {
                setBrandName(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  brand: ''
                }))
              }}
              placeholder="Enter brand name"
            />

              {errors.brand && (
              <span className="field-error">
                {errors.brand}
              </span>
              )}
            </div>


            <div className="form-field">
              <label>Unit</label>

            <select
              value={selectedUnit}
              onChange={event => {
                setSelectedUnit(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  unit: ''
                }))
              }}
            >
              <option value="">Select Unit</option>

              {units.map((unit, index) => (
                <option
                  key={index}
                  value={unit.unitId}
                >
                  {unit.unitName}
                </option>
              ))}
            </select>

              {errors.unit && (
              <span className="field-error">
                {errors.unit}
              </span>
              )}
            </div>


            <div className="form-field">
              <label>Quantity</label>

            <input
              type="number"
              value={quantity}
              onChange={event => {
                setQuantity(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  quantity: ''
                }))
              }}
              placeholder="Enter quantity"
              min="1"
            />

              {errors.quantity && (
              <span className="field-error">
                {errors.quantity}
              </span>
              )}
            </div>


            <div className="form-field">
              <label>Purchase Amount</label>

            <input
              type="number"
              value={purchaseAmount}
              onChange={event => {
                setPurchaseAmount(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  amount: ''
                }))
              }}
              placeholder="Enter purchase amount"
              min="1"
              step="0.01"
            />

              {errors.amount && (
              <span className="field-error">
                {errors.amount}
              </span>
              )}
            </div>


            <div className="form-field">
              <label>Purchase Date</label>

            <input
              type="date"
              value={purchaseDate}
              onChange={event => {
                setPurchaseDate(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  date: ''
                }))
              }}
            />

              {errors.date && (
              <span className="field-error">
                {errors.date}
              </span>
              )}
            </div>


            <div className="buttons">

              <button
                type="button"
                className="secondary-button"
                onClick={onBack}
              >
                Back to Home
              </button>

              <button
                type="submit"
                className="primary-button"
              >
                Submit Purchase
              </button>

            </div>

          </form>


          {message && (
            <p>{message}</p>
          )}


          {showSuccess && (
            <div className="success-popup">

              <div className="success-icon">
                ✓
              </div>

              <h2>Success!</h2>

              <p>
                Purchase details added successfully.
              </p>

              <div className="purchase-ids">

                <p>
                  <strong>Purchase ID:</strong> {purchaseId}
                </p>

                <p>
                  <strong>Transaction ID:</strong> {transactionId}
                </p>

              </div>

              <button
                className="primary-button"
                onClick={() => setShowSuccess(false)}
              >
                OK
              </button>

            </div>
          )}

        </div>

      </main>

      <footer className="footer">
        Inventory Management System
      </footer>

    </div>
  )
}

export default PurchaseOrder
