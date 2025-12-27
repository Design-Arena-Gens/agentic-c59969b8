'use client';
import { useState } from 'react';

export default function DesignArenaGuide() {
  const [activeTab, setActiveTab] = useState('builders');
  const [selectedFeature, setSelectedFeature] = useState(null);

  const content = {
    builders: {
      title: 'Builders',
      subtitle: '🛠️ Herramientas de Construcción Visual',
      features: [
        {
          name: 'Drag & Drop Builder',
          description: 'Crea interfaces arrastrando y soltando componentes sin escribir código',
          capabilities: [
            'Sistema de cuadrícula flexible',
            'Alineación automática de elementos',
            'Responsive design integrado',
            'Preview en tiempo real',
            'Exportar código HTML/CSS/React'
          ],
          useCase: 'Ideal para prototipos rápidos, landing pages, y MVPs'
        },
        {
          name: 'Component Builder',
          description: 'Construye componentes reutilizables con propiedades personalizables',
          capabilities: [
            'Definir props dinámicas',
            'Estados y variantes',
            'Animaciones y transiciones',
            'Temas y tokens de diseño',
            'Documentación automática'
          ],
          useCase: 'Perfecto para design systems y bibliotecas de componentes'
        },
        {
          name: 'Form Builder',
          description: 'Diseña formularios complejos con validación y lógica condicional',
          capabilities: [
            'Validación en tiempo real',
            'Campos condicionales',
            'Multi-step forms',
            'Integración con APIs',
            'Auto-save y recuperación'
          ],
          useCase: 'Excelente para encuestas, onboarding, y formularios de datos'
        },
        {
          name: 'Layout Builder',
          description: 'Crea layouts responsivos con sistemas de grids avanzados',
          capabilities: [
            'CSS Grid y Flexbox',
            'Breakpoints personalizados',
            'Container queries',
            'Espaciado consistente',
            'Templates pre-diseñados'
          ],
          useCase: 'Estructura de páginas y aplicaciones web completas'
        }
      ]
    },
    dataviz: {
      title: 'Data Visualization',
      subtitle: '📊 Visualización de Datos Interactiva',
      features: [
        {
          name: 'Chart Builder',
          description: 'Crea gráficos interactivos con múltiples tipos de visualización',
          capabilities: [
            'Líneas, barras, áreas, pie, scatter',
            'Zoom y pan interactivos',
            'Tooltips personalizables',
            'Leyendas y anotaciones',
            'Exportar a PNG/SVG/PDF'
          ],
          useCase: 'Dashboards analíticos y reportes de datos'
        },
        {
          name: 'Dashboard Builder',
          description: 'Diseña dashboards con widgets de datos conectados en tiempo real',
          capabilities: [
            'Grid de widgets ajustable',
            'Filtros globales',
            'Actualización en tiempo real',
            'Drill-down en datos',
            'Temas dark/light'
          ],
          useCase: 'Paneles de control empresariales y monitoreo'
        },
        {
          name: 'Map Visualizations',
          description: 'Visualiza datos geográficos con mapas interactivos',
          capabilities: [
            'Mapas de calor',
            'Marcadores personalizados',
            'Capas de datos',
            'Clustering automático',
            'Geolocalizacion y rutas'
          ],
          useCase: 'Análisis geoespacial y logística'
        },
        {
          name: 'Data Tables',
          description: 'Tablas avanzadas con ordenamiento, filtrado y paginación',
          capabilities: [
            'Virtualización para grandes datasets',
            'Edición inline',
            'Columnas fijas',
            'Agrupación y agregación',
            'Exportar a Excel/CSV'
          ],
          useCase: 'Administración de datos y reportes tabulares'
        }
      ]
    },
    components: {
      title: 'UI Components',
      subtitle: '🎨 Componentes de Interfaz Listos',
      features: [
        {
          name: 'Design System Components',
          description: 'Biblioteca completa de componentes siguiendo mejores prácticas',
          capabilities: [
            'Botones, inputs, selects',
            'Modals, drawers, tooltips',
            'Navigation bars y menús',
            'Cards, lists, grids',
            'Accesibilidad ARIA integrada'
          ],
          useCase: 'Base para cualquier aplicación web moderna'
        },
        {
          name: 'Advanced Interactions',
          description: 'Componentes con interacciones complejas pre-construidas',
          capabilities: [
            'Drag and drop sortable lists',
            'Infinite scroll',
            'Virtual scrolling',
            'Gesture controls',
            'Keyboard shortcuts'
          ],
          useCase: 'Aplicaciones con UX avanzada'
        },
        {
          name: 'Animation Components',
          description: 'Componentes con animaciones fluidas y profesionales',
          capabilities: [
            'Page transitions',
            'Loading states',
            'Micro-interactions',
            'Skeleton screens',
            'Motion presets'
          ],
          useCase: 'Interfaces dinámicas y engaging'
        },
        {
          name: 'Custom Theming',
          description: 'Sistema de temas con tokens de diseño personalizables',
          capabilities: [
            'Variables CSS/tokens',
            'Dark mode automático',
            'Paletas de colores',
            'Tipografía responsive',
            'Espaciado consistente'
          ],
          useCase: 'Branding y personalización de marca'
        }
      ]
    }
  };

  const currentContent = content[activeTab];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>

        {/* Header */}
        <header style={{
          textAlign: 'center',
          padding: '60px 20px',
          color: 'white'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            marginBottom: '20px',
            textShadow: '0 4px 6px rgba(0,0,0,0.2)'
          }}>
            Design Arena
          </h1>
          <p style={{
            fontSize: '1.4rem',
            opacity: 0.95,
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Tu plataforma completa para construir experiencias visuales increíbles
          </p>
        </header>

        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'center',
          marginBottom: '40px',
          flexWrap: 'wrap'
        }}>
          {Object.keys(content).map(tab => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setSelectedFeature(null);
              }}
              style={{
                padding: '15px 35px',
                fontSize: '1.1rem',
                fontWeight: '600',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: activeTab === tab
                  ? 'white'
                  : 'rgba(255,255,255,0.2)',
                color: activeTab === tab ? '#667eea' : 'white',
                transform: activeTab === tab ? 'scale(1.05)' : 'scale(1)',
                boxShadow: activeTab === tab
                  ? '0 10px 25px rgba(0,0,0,0.2)'
                  : 'none'
              }}
            >
              {content[tab].title}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          minHeight: '500px'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#2d3748',
              marginBottom: '10px'
            }}>
              {currentContent.subtitle}
            </h2>
            <div style={{
              width: '80px',
              height: '4px',
              background: 'linear-gradient(90deg, #667eea, #764ba2)',
              margin: '20px auto',
              borderRadius: '2px'
            }}></div>
          </div>

          {/* Features Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '25px',
            marginBottom: '30px'
          }}>
            {currentContent.features.map((feature, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedFeature(idx)}
                style={{
                  padding: '25px',
                  borderRadius: '15px',
                  border: selectedFeature === idx
                    ? '3px solid #667eea'
                    : '2px solid #e2e8f0',
                  background: selectedFeature === idx
                    ? '#f7fafc'
                    : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: selectedFeature === idx ? 'scale(1.02)' : 'scale(1)',
                  boxShadow: selectedFeature === idx
                    ? '0 8px 20px rgba(102,126,234,0.2)'
                    : '0 2px 8px rgba(0,0,0,0.05)'
                }}
              >
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  color: '#2d3748',
                  marginBottom: '12px'
                }}>
                  {feature.name}
                </h3>
                <p style={{
                  color: '#4a5568',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                  marginBottom: '15px'
                }}>
                  {feature.description}
                </p>
                <div style={{
                  padding: '10px',
                  background: '#edf2f7',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  color: '#667eea',
                  fontWeight: '600'
                }}>
                  {feature.useCase}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed View */}
          {selectedFeature !== null && (
            <div style={{
              marginTop: '40px',
              padding: '30px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '15px',
              color: 'white',
              animation: 'slideIn 0.4s ease'
            }}>
              <h3 style={{
                fontSize: '1.8rem',
                fontWeight: '700',
                marginBottom: '20px'
              }}>
                🚀 Capacidades de {currentContent.features[selectedFeature].name}
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '15px'
              }}>
                {currentContent.features[selectedFeature].capabilities.map((cap, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: '15px 20px',
                      background: 'rgba(255,255,255,0.15)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <span style={{ marginRight: '10px', fontSize: '1.2rem' }}>✓</span>
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Call to Action */}
          <div style={{
            marginTop: '50px',
            padding: '30px',
            background: '#f7fafc',
            borderRadius: '15px',
            textAlign: 'center'
          }}>
            <h4 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#2d3748',
              marginBottom: '15px'
            }}>
              ¿Listo para empezar?
            </h4>
            <p style={{
              color: '#4a5568',
              marginBottom: '20px',
              fontSize: '1rem'
            }}>
              Selecciona cualquier herramienta arriba para ver sus capacidades completas
            </p>
            <div style={{
              display: 'flex',
              gap: '15px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button style={{
                padding: '12px 30px',
                fontSize: '1rem',
                fontWeight: '600',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                boxShadow: '0 4px 12px rgba(102,126,234,0.4)'
              }}>
                Explorar Documentación
              </button>
              <button style={{
                padding: '12px 30px',
                fontSize: '1rem',
                fontWeight: '600',
                border: '2px solid #667eea',
                borderRadius: '8px',
                cursor: 'pointer',
                background: 'white',
                color: '#667eea'
              }}>
                Ver Ejemplos
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={{
          textAlign: 'center',
          padding: '40px 20px',
          color: 'white',
          opacity: 0.9
        }}>
          <p style={{ fontSize: '0.95rem' }}>
            Design Arena - Construye más rápido, diseña mejor
          </p>
        </footer>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
