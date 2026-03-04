# Currents Cypress Demo

基于 Cypress 的 E2E 测试示例项目，集成 [Currents.dev](https://currents.dev) 用于测试结果录制与 CI 报告。

## 技术栈

- **Cypress** 12.x（E2E 测试）
- **cypress-cloud**（Currents.dev 集成，录制与并行运行）
- **Node.js** 20+

> 说明：Currents 暂不支持 Cypress 13+，项目锁定使用 Cypress 12。

## 项目结构

```
├── .github/workflows/ci.yml   # GitHub Actions CI（上报 Currents）
├── cypress/
│   ├── e2e/
│   │   └── login.cy.js        # Saucedemo 登录场景用例
│   └── support/
│       └── e2e.js             # 支持文件（含 cypress-cloud/support）
├── cypress.config.js          # Cypress 配置（含 cloudPlugin、baseUrl）
├── currents.config.js         # Currents 配置（projectId、recordKey）
├── package.json
└── README.md
```

## 环境要求

- Node.js 20+
- npm

## 本地使用

### 安装依赖

```bash
npm install
```

### 安装 Cypress 二进制（Currents 镜像）

首次或需要重装时执行：

```bash
CYPRESS_DOWNLOAD_MIRROR=https://cy-cdn.currents.dev npx cypress install --force
```

### 运行测试

| 命令 | 说明 |
|------|------|
| `npx cypress open` | 打开 Cypress 交互界面 |
| `npx cypress run` | 本地无录制运行 |
| `npx cypress run --spec cypress/e2e/login.cy.js` | 只跑登录用例 |

### 上报到 Currents.dev

需要先设置 Record Key（在 [Currents 项目设置](https://app.currents.dev) 中获取）：

```bash
export CURRENTS_RECORD_KEY="<你的 Record Key>"
npx cypress-cloud run --parallel --record --key $CURRENTS_RECORD_KEY --ci-build-id $CI_BUILD_ID
```

或使用 `.env`（不要提交到 Git）：

```bash
# .env
CURRENTS_RECORD_KEY=你的RecordKey
```

## CI（GitHub Actions）

- 工作流文件：`.github/workflows/ci.yml`
- 触发：推送到或 PR 到 `main` / `master`
- 步骤：检出代码 → Node 20 + `npm ci` → 使用 Currents 镜像安装 Cypress → `cypress-cloud run --parallel --record`

### 配置 Currents 录制

在 GitHub 仓库中添加 Secret：

1. 打开仓库 **Settings** → **Secrets and variables** → **Actions**
2. 新建 **Repository secret**：名称为 `CURRENTS_RECORD_KEY`，值为 Currents.dev 中的 Record Key

未配置该 Secret 时，CI 仍会跑测试，但无法向 Currents 上报结果。

## 测试场景

- **被测站点**：[Saucedemo](https://www.saucedemo.com)（Swag Labs 演示站）
- **用例**：`cypress/e2e/login.cy.js`
  - 使用账号 `standard_user`、密码 `secret_sauce` 登录
  - 断言：跳转到 `/inventory.html`，且商品列表区域可见

## 配置说明

| 文件 | 作用 |
|------|------|
| `cypress.config.js` | Cypress 配置：`baseUrl`、`cloudPlugin`、`video: true`、`supportFile` |
| `currents.config.js` | Currents：`projectId: 'IaZJuK'`，`recordKey` 从环境变量 `CURRENTS_RECORD_KEY` 读取 |

## 参考

- [Currents 文档](https://docs.currents.dev)
- [Cypress 文档](https://docs.cypress.io)
- [Currents - Cypress 13 支持说明](https://currents.dev/posts/v13-blocking)
