import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'
import { menuItems } from '../data/menu'
import type { MenuItem } from '../types'

const CATEGORIES = [
  { key: 'alle', label: 'Alle' },
  { key: 'shawarma', label: 'Shawarma' },
  { key: 'durum', label: 'Durum' },
  { key: 'pita', label: 'Pita' },
  { key: 'menu', label: 'Menuer' },
  { key: 'drikke', label: 'Drikke' },
  { key: 'tilbehor', label: 'Tilbehør' },
]

const MAIN_CATEGORIES = new Set(['shawarma', 'durum', 'pita', 'menu'])

const ALL_TOPPINGS = ['Tomat', 'Løg', 'Agurk', 'Hvidkål', 'Rødkål', 'Ekstra chili']
const SAUCES = ['Garlic sauce', 'Chilisauce', 'Begge', 'Ingen']
const DRINKS = ['Ingen', 'Cola', 'Diet Cola', 'Pepsi', 'Faxe Kondi', 'Sprite', 'Vand']

function buildCustomizationsString(
  isMain: boolean,
  toppings: Set<string>,
  sauce: string,
  drink: string
): string {
  const parts: string[] = []

  if (isMain) {
    const removedToppings = ALL_TOPPINGS.filter(t => !toppings.has(t))
    removedToppings.forEach(t => parts.push(`Uden ${t}`))
    if (sauce !== 'Garlic sauce') parts.push(sauce)
    if (drink !== 'Ingen') parts.push(drink)
  }

  return parts.join(' · ')
}

export default function OrderPage() {
  const { addToCart } = useStore()
  const [activeCategory, setActiveCategory] = useState('alle')
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  // Sheet state
  const [toppings, setToppings] = useState<Set<string>>(new Set(ALL_TOPPINGS))
  const [sauce, setSauce] = useState('Garlic sauce')
  const [drink, setDrink] = useState('Ingen')

  const filtered = activeCategory === 'alle'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  function openSheet(item: MenuItem) {
    // Reset customizations to defaults each time
    setToppings(new Set(ALL_TOPPINGS))
    setSauce('Garlic sauce')
    setDrink('Ingen')
    setSelectedItem(item)
  }

  function closeSheet() {
    setSelectedItem(null)
  }

  function handleConfirm() {
    if (!selectedItem) return
    const isMain = MAIN_CATEGORIES.has(selectedItem.category)
    const customizations = buildCustomizationsString(isMain, toppings, sauce, drink)
    addToCart({
      id: selectedItem.id,
      name: selectedItem.name,
      price: selectedItem.price,
      qty: 1,
      image: selectedItem.imageUrl,
      ...(customizations ? { customizations } : {}),
    })
    setSelectedItem(null)
  }

  function toggleTopping(t: string) {
    setToppings(prev => {
      const next = new Set(prev)
      if (next.has(t)) next.delete(t)
      else next.add(t)
      return next
    })
  }

  const isMain = selectedItem ? MAIN_CATEGORIES.has(selectedItem.category) : false

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 88 }}>
      <TopBar title="Menu" showCart />

      {/* Category filter */}
      <div style={{
        display: 'flex',
        gap: 8,
        padding: '12px 20px',
        overflowX: 'auto',
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
      }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            style={{
              flexShrink: 0,
              padding: '8px 16px',
              borderRadius: 9999,
              border: 'none',
              backgroundColor: activeCategory === cat.key ? '#D32F2F' : '#F5F1EE',
              color: activeCategory === cat.key ? '#FFFFFF' : '#6B5E58',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu list */}
      <div style={{ padding: '4px 20px 0' }}>
        {filtered.map(item => (
          <div
            key={item.id}
            onClick={() => openSheet(item)}
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5DDD9',
              borderRadius: 12,
              marginBottom: 12,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 14px',
              cursor: 'pointer',
            }}
          >
            {/* Image */}
            {item.imageUrl && (
              <img
                src={item.imageUrl}
                alt={item.name}
                style={{
                  width: 80,
                  height: 80,
                  objectFit: 'cover',
                  borderRadius: 8,
                  flexShrink: 0,
                }}
              />
            )}

            {/* Text content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {/* Name + badges */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                <span style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: 16,
                  color: '#1A1A1A',
                  lineHeight: 1.3,
                }}>
                  {item.name}
                </span>
                {item.popular && (
                  <span style={{
                    backgroundColor: '#D32F2F',
                    color: '#FFFFFF',
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: 9,
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: 9999,
                    letterSpacing: '0.06em',
                    whiteSpace: 'nowrap',
                  }}>
                    POPULÆR
                  </span>
                )}
                {item.spicy && (
                  <span style={{
                    backgroundColor: '#FF6B35',
                    color: '#FFFFFF',
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: 9,
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: 9999,
                    letterSpacing: '0.04em',
                    whiteSpace: 'nowrap',
                  }}>
                    STÆRK
                  </span>
                )}
              </div>

              {/* Description */}
              <div style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 400,
                fontSize: 13,
                color: '#6B5E58',
                lineHeight: 1.5,
                marginBottom: 10,
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}>
                {item.description}
              </div>

              {/* Price + button */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: 18,
                  color: '#1A1A1A',
                }}>
                  {item.price} kr
                </span>
                <button
                  onClick={e => { e.stopPropagation(); openSheet(item) }}
                  style={{
                    backgroundColor: '#D32F2F',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 9999,
                    padding: '8px 16px',
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Læg i kurv
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Customization bottom sheet */}
      {selectedItem && (
        <div
          onClick={closeSheet}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'flex-end',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px 24px 0 0',
              boxShadow: '0 -4px 24px rgba(0,0,0,0.15)',
              maxHeight: '80vh',
              overflowY: 'auto',
              padding: '0 0 32px',
            }}
          >
            {/* Handle bar */}
            <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 8px' }}>
              <div style={{
                width: 40,
                height: 4,
                borderRadius: 2,
                backgroundColor: '#E5DDD9',
              }} />
            </div>

            {/* Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 20px 16px',
              borderBottom: '1px solid #E5DDD9',
            }}>
              <div>
                <div style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: 18,
                  color: '#1A1A1A',
                  lineHeight: 1.3,
                }}>
                  {selectedItem.name}
                </div>
                <div style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  fontSize: 15,
                  color: '#D32F2F',
                  marginTop: 2,
                }}>
                  {selectedItem.price} kr
                </div>
              </div>
              <button
                onClick={closeSheet}
                style={{
                  background: '#F5F1EE',
                  border: 'none',
                  borderRadius: '50%',
                  width: 36,
                  height: 36,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
                aria-label="Luk"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 4L4 12M4 4l8 8" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Main item sections: toppings, sauce, drink */}
            {isMain && (
              <>
                {/* Toppings */}
                <div style={{ padding: '20px 20px 0' }}>
                  <div style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: 14,
                    color: '#1A1A1A',
                    marginBottom: 12,
                  }}>
                    Toppings
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {ALL_TOPPINGS.map(t => (
                      <label
                        key={t}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          cursor: 'pointer',
                        }}
                      >
                        <div
                          onClick={() => toggleTopping(t)}
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 6,
                            border: `2px solid ${toppings.has(t) ? '#D32F2F' : '#E5DDD9'}`,
                            backgroundColor: toppings.has(t) ? '#D32F2F' : '#FFFFFF',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {toppings.has(t) && (
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                              <path d="M2 6l3 3 5-5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                        <span style={{
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: 15,
                          color: '#1A1A1A',
                        }}>
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Sauce */}
                <div style={{ padding: '20px 20px 0' }}>
                  <div style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: 14,
                    color: '#1A1A1A',
                    marginBottom: 12,
                  }}>
                    Sauce
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {SAUCES.map(s => (
                      <label
                        key={s}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          cursor: 'pointer',
                        }}
                      >
                        <div
                          onClick={() => setSauce(s)}
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            border: `2px solid ${sauce === s ? '#D32F2F' : '#E5DDD9'}`,
                            backgroundColor: '#FFFFFF',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {sauce === s && (
                            <div style={{
                              width: 10,
                              height: 10,
                              borderRadius: '50%',
                              backgroundColor: '#D32F2F',
                            }} />
                          )}
                        </div>
                        <span style={{
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: 15,
                          color: '#1A1A1A',
                        }}>
                          {s}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Drink */}
                <div style={{ padding: '20px 20px 0' }}>
                  <div style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: 14,
                    color: '#1A1A1A',
                    marginBottom: 12,
                  }}>
                    Drikke
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {DRINKS.map(d => (
                      <label
                        key={d}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          cursor: 'pointer',
                        }}
                      >
                        <div
                          onClick={() => setDrink(d)}
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            border: `2px solid ${drink === d ? '#D32F2F' : '#E5DDD9'}`,
                            backgroundColor: '#FFFFFF',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {drink === d && (
                            <div style={{
                              width: 10,
                              height: 10,
                              borderRadius: '50%',
                              backgroundColor: '#D32F2F',
                            }} />
                          )}
                        </div>
                        <span style={{
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: 15,
                          color: '#1A1A1A',
                        }}>
                          {d}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Confirm button */}
            <div style={{ padding: '24px 20px 0' }}>
              <button
                onClick={handleConfirm}
                style={{
                  width: '100%',
                  backgroundColor: '#D32F2F',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 9999,
                  padding: '16px 0',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: 'pointer',
                }}
              >
                Læg i kurv
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
