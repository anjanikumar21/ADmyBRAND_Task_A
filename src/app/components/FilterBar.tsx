"use client"

import { useState, useEffect } from "react"
import { DateRangePicker, RangeKeyDict } from "react-date-range"
import 'react-date-range/dist/styles.css' // main css file
import 'react-date-range/dist/theme/default.css' // theme css file

export default function FilterBar() {
  // Initial date range: last 7 days
  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(new Date().setDate(new Date().getDate() - 7)),
    endDate: new Date(),
    key: 'selection',
  })

  const [showPicker, setShowPicker] = useState(false)

  // Toggle date picker visibility
  const togglePicker = () => setShowPicker(!showPicker)

  // Handler for date range change
  const handleSelect = (ranges: RangeKeyDict) => {
    const range = ranges.selection
    setSelectionRange({
      startDate: range.startDate ?? new Date(),
      endDate: range.endDate ?? new Date(),
      key: 'selection',
    })
  }

  // Format date range display string
  const formatDate = (date: Date) =>
    date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <div className="relative inline-block text-left">
      <button
        className="btn"
        onClick={togglePicker}
        aria-haspopup="true"
        aria-expanded={showPicker ? "true" : "false"}
        type="button"
      >
        {`${formatDate(selectionRange.startDate)} - ${formatDate(selectionRange.endDate)}`}
      </button>

      {showPicker && (
        <div
          className="absolute z-50 mt-2 text-black"
          onBlur={() => setShowPicker(false)}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
        >
          <DateRangePicker
            ranges={[selectionRange]}
            onChange={handleSelect}
            moveRangeOnFirstSelection={false}
            editableDateInputs={true}
            months={1}
            direction="horizontal"
            rangeColors={['#000205ff']}
            maxDate={new Date()}
          />
        </div>
      )}
    </div>
  )
}
