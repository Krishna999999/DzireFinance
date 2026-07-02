import { useMemo, useState } from 'react'
import CarCard from './CarCard.jsx'
import { SearchIcon } from './icons.jsx'
import carsData, { brandList } from '../data/carsData.js'
import useReveal from '../hooks/useReveal.js'
import './CarsListing.css'

const PAGE_SIZE = 9

export default function CarsListing() {
  const [brand, setBrand] = useState('All')
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [ref, inView] = useReveal()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return carsData.filter((c) => {
      const matchesBrand = brand === 'All' || c.brand === brand
      const matchesQuery =
        !q || `${c.brand} ${c.model} ${c.type}`.toLowerCase().includes(q)
      return matchesBrand && matchesQuery
    })
  }, [brand, query])

  const visibleCars = filtered.slice(0, visible)

  function handleBrandChange(next) {
    setBrand(next)
    setVisible(PAGE_SIZE)
  }

  function handleQueryChange(e) {
    setQuery(e.target.value)
    setVisible(PAGE_SIZE)
  }

  return (
    <section id="cars" className="section cars">
      <div className="container">
        <div className="section-head center reveal in-view">
          <span className="eyebrow">Browse Inventory</span>
          <h2 className="section-title">Find Your Next Car Across Every Major Brand</h2>
          <p className="section-sub">
            {carsData.length}+ models from Maruti, Hyundai, Tata, Kia, Toyota and Mahindra —
            filter by brand or search by model.
          </p>
        </div>

        <div className="cars-toolbar">
          <div className="cars-search">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search by model, e.g. Creta, Nexon, Swift..."
              value={query}
              onChange={handleQueryChange}
              aria-label="Search cars"
            />
          </div>

          <div className="cars-filters" role="tablist" aria-label="Filter by brand">
            {brandList.map((b) => (
              <button
                key={b}
                className={`cars-filter-chip ${brand === b ? 'is-active' : ''}`}
                onClick={() => handleBrandChange(b)}
                role="tab"
                aria-selected={brand === b}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="cars-empty">
            <p>No cars match "{query}". Try a different model name or brand filter.</p>
          </div>
        ) : (
          <div ref={ref} className={`cars-grid reveal ${inView ? 'in-view' : ''}`}>
            {visibleCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        {visible < filtered.length && (
          <div className="cars-load-more">
            <button className="btn btn-outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              Show More Cars ({filtered.length - visible} left)
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
