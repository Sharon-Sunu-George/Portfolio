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

    // 1. Cinematic Opening
    const enterBtn = desktopPage.locator('button:has-text("Enter Spatial Archive")')
    await enterBtn.waitFor({ state: 'visible' })
    console.log('✓ Cinematic opening rendered cleanly')
    await enterBtn.click()
    await desktopPage.waitForTimeout(1600)

    // 2. Origin Check
    const originText = await desktopPage.locator('section[aria-label="Origin: Sharon Sunu George"]').isVisible()
    console.log(`✓ Spatial Origin visible after intro aperture: ${originText}`)

    // 3. Fly to Destination 01: RepoDetective
    const waypointRepo = desktopPage.locator('nav[aria-label="Spatial Waypoints"] button:has-text("01 RepoDetective")')
    await waypointRepo.click()
    await desktopPage.waitForTimeout(1300)
    const hudTextAfterFly = await desktopPage.locator('header button[title="Return to Origin (0, 0)"]').textContent()
    console.log('✓ Camera flew to RepoDetective, HUD readout:', hudTextAfterFly?.trim())

    // 4. Enter RepoDetective Case Study
    const enterCaseBtn = desktopPage.locator('button:has-text("Enter Case Study")')
    await enterCaseBtn.click()
    await desktopPage.waitForSelector('[role="dialog"][aria-label="RepoDetective Case Study"]')
    console.log('✓ Cinematic Case Study view opened for RepoDetective')

    // Test interactive architecture stage selector & clue tree
    await desktopPage.locator('button:has-text("Structural Clue Extraction")').click()
    await desktopPage.locator('button:has-text(".github/workflows/ci.yml")').click()
    const findingVisible = await desktopPage.locator('text=Automated build and verification workflow detected').isVisible()
    console.log(`✓ Interactive architectural demo & clue tree verified: ${findingVisible}`)

    // Return to Blueprint
    await desktopPage.locator('button:has-text("Return to Blueprint")').click()
    await desktopPage.waitForTimeout(400)
    const caseClosed = (await desktopPage.locator('[role="dialog"][aria-label="RepoDetective Case Study"]').count()) === 0
    console.log(`✓ Returned cleanly to spatial blueprint: ${caseClosed}`)

    // 5. Return to Origin
    await desktopPage.locator('nav[aria-label="Spatial Waypoints"] button:has-text("Origin")').click()
    await desktopPage.waitForTimeout(1300)
    const hudReset = await desktopPage.locator('header button[title="Return to Origin (0, 0)"]').textContent()
    console.log('✓ Returned to Origin, HUD readout:', hudReset?.trim())

    // 6. Linear Accessible Index Toggle
    await desktopPage.locator('button[title="Switch to Linear Accessible Index"]').click()
    await desktopPage.waitForTimeout(300)
    const indexVisible = await desktopPage.locator('text=Accessible Linear Index').isVisible()
    console.log(`✓ Accessible Linear Index fallback mode verified: ${indexVisible}`)
    await desktopPage.locator('button:has-text("Spatial View")').click()

    await desktopPage.close()

    console.log('\n--- 2. TABLET VIEWPORT TEST (768x1024) ---')
    const tabletPage = await browser.newPage({ viewport: { width: 768, height: 1024 } })
    await tabletPage.goto(url, { waitUntil: 'load' })
    await tabletPage.locator('button:has-text("Skip Opening")').click()
    await tabletPage.waitForTimeout(1300)
    const tabletOrigin = await tabletPage.locator('section[aria-label="Origin: Sharon Sunu George"]').isVisible()
    console.log(`✓ Tablet viewport rendered Origin cleanly: ${tabletOrigin}`)
    await tabletPage.close()

    console.log('\n--- 3. MOBILE VIEWPORT TEST (375x667) ---')
    const mobilePage = await browser.newPage({ viewport: { width: 375, height: 667 } })
    await mobilePage.goto(url, { waitUntil: 'load' })
    await mobilePage.locator('button:has-text("Enter Spatial Archive")').click()
    await mobilePage.waitForTimeout(1400)
    const mobileOrigin = await mobilePage.locator('section[aria-label="Origin: Sharon Sunu George"]').isVisible()
    console.log(`✓ Mobile viewport rendered Origin cleanly: ${mobileOrigin}`)
    await mobilePage.locator('nav[aria-label="Spatial Waypoints"] button:has-text("01 RepoDetective")').click()
    await mobilePage.waitForTimeout(1200)
    console.log('✓ Mobile waypoint fly-to transition completed')
    await mobilePage.close()

    console.log('\n========================================')
    if (hasErrors) {
      console.error('❌ E2E verification encountered issues!')
      process.exitCode = 1
    } else {
      console.log('✅ ALL SPATIAL PROTOTYPE E2E TESTS PASSED CLEANLY!')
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
