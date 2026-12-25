import { useEffect, useState } from 'react'

function PurchaseReports({ onBack }) {
  const [vendors, setVendors] = useState([])
  const [selectedVendor, setSelectedVendor] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [reports, setReports] = useState([])
  const [message, setMessage] = useState('')
  const [reportSuccess, setReportSuccess] = useState(false)

  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetch('http://localhost:8081/vendors')
      .then(response => response.json())
      .then(data => setVendors(data))
      .catch(error => {
        console.error('Error loading vendors:', error)
        setMessage('Unable to load vendors.')
      })
  }, [])

  const handleGenerateReport = async (event) => {
    event.preventDefault()

    setMessage('')
    setReports([])
    setReportSuccess(false)

    const newErrors = {}

    if (!selectedVendor) {
      newErrors.vendor = 'Please select a vendor.'
    }

    if (!fromDate) {
      newErrors.fromDate = 'Please select a from date.'
    }

    if (!toDate) {
      newErrors.toDate = 'Please select a to date.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    const reportData = {
      fromDate: fromDate,
      toDate: toDate,
      vendorName: selectedVendor
    }

    try {
      const response = await fetch(
        'http://localhost:8081/report/controller/getPurchaseDetails',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(reportData)
        }
      )

      if (!response.ok) {
        throw new Error('Failed to generate report')
      }

      const data = await response.json()

      console.log('Report response:', data)

      if (data.length === 0) {
        setMessage('No purchase records found.')
      } else {
        setReports(data)
        setReportSuccess(true)
      }
    } catch (error) {
      console.error('Error generating report:', error)
      setMessage('Error generating report.')
    }
  }

  return (
    <div className="app">

      <header className="header">
        <h1>Glory Textiles</h1>
        <h2>Inventory Management System</h2>
      </header>

      <main className="main">

        <div className={`card ${reports.length > 0 ? 'report-card-expanded' : ''}`}>

          <h1>Purchase Reports</h1>

          <form className="form" onSubmit={handleGenerateReport}>

            <label>Vendor</label>

            <select
              value={selectedVendor}
              onChange={event => {
                setSelectedVendor(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  vendor: ''
                }))
              }}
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


            <label>From Date</label>

            <input
              type="date"
              value={fromDate}
              onChange={event => {
                setFromDate(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  fromDate: ''
                }))
              }}
            />

            {errors.fromDate && (
              <span className="field-error">
                {errors.fromDate}
              </span>
            )}


            <label>To Date</label>

            <input
              type="date"
              value={toDate}
              onChange={event => {
                setToDate(event.target.value)

                setErrors(prev => ({
                  ...prev,
                  toDate: ''
                }))
              }}
            />

            {errors.toDate && (
              <span className="field-error">
                {errors.toDate}
              </span>
            )}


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
                Generate Report
              </button>

            </div>

          </form>


          {message && (
            <p>{message}</p>
          )}


          {reportSuccess && (
            <div className="report-success-message">

              <span className="success-check">
                ✓
              </span>

              <div>
                <strong>Report Generated Successfully</strong>

                <p>
                  {reports.length} transaction(s) found
                </p>
              </div>

            </div>
          )}


          {reports.length > 0 && (
            <div className="report-table">

              <h2>Purchase Details</h2>

              <div className="report-table-container">

                <table>

                  <thead>
                    <tr>
                      <th>Purchase ID</th>
                      <th>Transaction ID</th>
                      <th>Vendor</th>
                      <th>Brand</th>
                      <th>Quantity</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {reports.map((purchase, index) => (
                      <tr key={purchase.purchaseId || index}>

                        <td>{purchase.purchaseId}</td>

                        <td>{purchase.transactionId}</td>

                        <td>{purchase.vendorName}</td>

                        <td>{purchase.brandName}</td>

                        <td>{purchase.quantity}</td>

                        <td>₹{purchase.purchaseAmount}</td>

                        <td>{purchase.purchaseDate}</td>

                        <td>
                          <span className="success-status">
                            ✓ Success
                          </span>
                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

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

export default PurchaseReports