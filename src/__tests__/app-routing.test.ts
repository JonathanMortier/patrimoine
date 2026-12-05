// @vitest-environment happy-dom
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../views/dashboard', () => ({ renderDashboard: vi.fn(async () => {}) }))
vi.mock('../views/saisie', () => ({ renderSaisie: vi.fn(async () => {}) }))
vi.mock('../views/credits', () => ({ renderCredits: vi.fn(async () => {}) }))
vi.mock('../views/projection', () => ({ renderProjection: vi.fn(async () => {}) }))
vi.mock('../views/reglages', () => ({ renderReglages: vi.fn(async () => {}) }))
vi.mock('../views/import', () => ({ renderImport: vi.fn() }))

import { mountApp } from '../app'
import { renderCredits } from '../views/credits'
import { renderSaisie } from '../views/saisie'

// Laisse à l'événement `hashchange` le temps d'être émis.
const settle = () => new Promise((r) => setTimeout(r, 20))
const activeTab = () => document.querySelector<HTMLElement>('.tab.active')!.dataset.route

describe('routage par hash', () => {
  beforeAll(() => {
    document.body.innerHTML = '<div id="app"></div>'
    mountApp(document.getElementById('app')!)
  })

  beforeEach(async () => {
    location.hash = '#/dashboard'
    await settle()
    vi.clearAllMocks()
  })

  it('rend l’écran quand le hash change sans passer par un onglet (retour navigateur)', async () => {
    location.hash = '#/credits'
    await settle()
    expect(renderCredits).toHaveBeenCalledTimes(1)
    expect(activeTab()).toBe('credits')
  })

  it('ne rend qu’une fois lors d’un clic sur un onglet', async () => {
    document.querySelector<HTMLButtonElement>('.tab[data-route="saisie"]')!.click()
    await settle()
    expect(renderSaisie).toHaveBeenCalledTimes(1)
    expect(activeTab()).toBe('saisie')
  })

  it('n’empile pas les écouteurs quand l’application est remontée', async () => {
    mountApp(document.getElementById('app')!)
    vi.clearAllMocks()
    location.hash = '#/credits'
    await settle()
    expect(renderCredits).toHaveBeenCalledTimes(1)
  })
})
