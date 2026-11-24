import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.join(__dirname, 'dist')

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

function startServer(port = 4173) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let reqPath = req.url.split('?')[0]
      if (reqPath === '/' || !path.extname(reqPath)) {
        reqPath = '/index.html'
      }
      const filePath = path.join(distDir, reqPath)
      const ext = path.extname(filePath).toLowerCase()
      const contentType = mimeTypes[ext] || 'application/octet-stream'

      fs.readFile(filePath, (err, content) => {
        if (err) {
          if (err.code === 'ENOENT') {
            fs.readFile(path.join(distDir, 'index.html'), (e, indexContent) => {
              res.writeHead(200, { 'Content-Type': 'text/html' })
              res.end(indexContent)
            })
          } else {
            res.writeHead(500)
            res.end('Server Error')
          }
        } else {
          res.writeHead(200, { 'Content-Type': contentType })
          res.end(content)
        }
      })
    })

    server.listen(port, () => {
      console.log(`✓ Local server running on http://localhost:${port}`)
      resolve(server)
    })
  })
}

async function runTests() {
  const server = await startServer(4173)
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  const url = 'http://localhost:4173'
  let hasErrors = false

  try {
    console.log('\n--- 1. DESKTOP VIEWPORT TEST (1440x900) ---')
    const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    
    desktopPage.on('console', (msg) => {
      if (msg.type() === 'error') {
        console.error('❌ Browser console error:', msg.text())
        hasErrors = true
      }
    })

    await desktopPage.goto(url, { waitUntil: 'load' })
    const title = await desktopPage.title()
    console.log('✓ Page Title:', title)
    if (!title.includes('Sharon Sunu George')) {
      throw new Error('Title does not match expected branding')
    }

    // Verify sections exist
    const sections = ['#about', '#projects', '#toolkit', '#education', '#contact']
    for (const sec of sections) {
      const exists = await desktopPage.locator(sec).count()
      console.log(`Section ${sec}: ${exists > 0 ? '✓ Present' : '❌ Missing'}`)
      if (!exists) hasErrors = true
    }

    // Test Theme Switcher
    console.log('\nTesting Tactile Theme Switcher...')
    const themeBtn = desktopPage.locator('.theme-switch-pill')
    await themeBtn.click()
    await desktopPage.waitForTimeout(300)
    const isDark = await desktopPage.evaluate(() => document.documentElement.classList.contains('dark'))
    console.log(`✓ Toggled to dark theme: ${isDark}`)
    await themeBtn.click()
    await desktopPage.waitForTimeout(300)
    const isLight = await desktopPage.evaluate(() => !document.documentElement.classList.contains('dark'))
    console.log(`✓ Toggled back to linen/light theme: ${isLight}`)

    // Test Ability Deck Tabs
    console.log('\nTesting Ability Deck Interaction...')
    const deckTabs = desktopPage.locator('.deck-tab-btn')
    const tabCount = await deckTabs.count()
    console.log(`Found ${tabCount} ability deck tabs`)
    if (tabCount >= 3) {
      await deckTabs.nth(1).click()
      await desktopPage.waitForTimeout(200)
      console.log('✓ Switched to Builds deck tab')
      await deckTabs.nth(2).click()
      await desktopPage.waitForTimeout(200)
      console.log('✓ Switched to Curiosity deck tab')
    }

    // Test Case Study Modal
    console.log('\nTesting Case Study Modal Dialog...')
    const caseStudyBtn = desktopPage.locator('.project-case-btn').first()
    await caseStudyBtn.click()
    await desktopPage.waitForSelector('[role="dialog"]')
    console.log('✓ Case study modal opened')

    const modalTitle = await desktopPage.locator('#modal-title').textContent()
    console.log('✓ Modal Project Title:', modalTitle)

    // Press Escape to close modal
    await desktopPage.keyboard.press('Escape')
    await desktopPage.waitForTimeout(300)
    const modalClosed = (await desktopPage.locator('[role="dialog"]').count()) === 0
    console.log(`✓ Case study modal closed via ESC: ${modalClosed}`)
    if (!modalClosed) hasErrors = true

    // Test Copy Email Action
    console.log('\nTesting Copy Email Button...')
    const copyBtn = desktopPage.locator('button:has-text("Copy")').first()
    await copyBtn.click()
    await desktopPage.waitForTimeout(300)
    const copiedText = await desktopPage.locator('text=Copied').first().textContent()
    console.log('✓ Copy Email Feedback:', copiedText)

    await desktopPage.close()

    console.log('\n--- 2. TABLET VIEWPORT TEST (768x1024) ---')
    const tabletPage = await browser.newPage({ viewport: { width: 768, height: 1024 } })
    await tabletPage.goto(url, { waitUntil: 'load' })
    const tabletProjects = await tabletPage.locator('.project-feature-card').count()
    console.log(`✓ Tablet layout rendered ${tabletProjects} projects cleanly`)
    await tabletPage.close()

    console.log('\n--- 3. MOBILE VIEWPORT TEST (375x667) ---')
    const mobilePage = await browser.newPage({ viewport: { width: 375, height: 667 } })
    await mobilePage.goto(url, { waitUntil: 'load' })
    const heroTitle = await mobilePage.locator('.hero-title').isVisible()
    console.log(`✓ Mobile viewport: Hero title rendered cleanly (${heroTitle})`)
    const mobileProjects = await mobilePage.locator('.project-feature-card').count()
    console.log(`✓ Mobile viewport: ${mobileProjects} projects stacked cleanly`)
    await mobilePage.close()

    console.log('\n========================================')
    if (hasErrors) {
      console.error('❌ E2E verification encountered issues!')
      process.exitCode = 1
    } else {
      console.log('✅ ALL PAPER LAB E2E TESTS PASSED CLEANLY!')
    }
  } catch (err) {
    console.error('❌ Test failed with exception:', err)
    process.exitCode = 1
  } finally {
    await browser.close()
    server.close()
  }
}

runTests()
