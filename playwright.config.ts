import {defineConfig} from "@playwright/test"
export default defineConfig({
 testDir:"tests/e2e",workers:2,
 use:{baseURL:"http://127.0.0.1:3000"},
 webServer:{command:"npm run start -- --hostname 127.0.0.1",url:"http://127.0.0.1:3000",reuseExistingServer:!process.env.CI},
 projects:[{name:"chromium",use:{browserName:"chromium"}},{name:"firefox",use:{browserName:"firefox"}},{name:"webkit",use:{browserName:"webkit"}},{name:"mobile",use:{browserName:"chromium",viewport:{width:390,height:844},isMobile:true,hasTouch:true}}]
})
