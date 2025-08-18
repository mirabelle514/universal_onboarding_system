export const essentialTools = {
  junior: {
    primary: [
      { name: 'Selenium WebDriver', category: 'Test Automation', commands: { macos: 'selenium-webdriver --version', windows: 'selenium-webdriver --version', linux: 'selenium-webdriver --version' } },
      { name: 'Postman', category: 'API Testing', commands: { macos: 'open -a Postman', windows: 'start postman', linux: 'postman' } },
      { name: 'Chrome DevTools', category: 'Browser Testing', commands: { macos: 'open -a "Google Chrome" --args --auto-open-devtools-for-tabs', windows: 'start chrome --auto-open-devtools-for-tabs', linux: 'google-chrome --auto-open-devtools-for-tabs' } },
      { name: 'TestRail', category: 'Test Management', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'JIRA', category: 'Bug Tracking', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Git', category: 'Version Control', commands: { macos: 'git --version', windows: 'git --version', linux: 'git --version' } },
      { name: 'VS Code', category: 'Code Editor', commands: { macos: 'code .', windows: 'code .', linux: 'code .' } }
    ],
    advanced: [
      { name: 'Cypress', category: 'E2E Testing', commands: { macos: 'npx cypress open', windows: 'npx cypress open', linux: 'npx cypress open' } },
      { name: 'Jest', category: 'Unit Testing', commands: { macos: 'npm test', windows: 'npm test', linux: 'npm test' } }
    ]
  },
  mid: {
    primary: [
      { name: 'JMeter', category: 'Performance Testing', commands: { macos: 'jmeter', windows: 'jmeter.bat', linux: 'jmeter' } },
      { name: 'Appium', category: 'Mobile Testing', commands: { macos: 'appium', windows: 'appium', linux: 'appium' } },
      { name: 'Docker', category: 'Test Environment', commands: { macos: 'docker --version', windows: 'docker --version', linux: 'docker --version' } },
      { name: 'Jenkins', category: 'CI/CD Integration', commands: { macos: 'jenkins --version', windows: 'jenkins --version', linux: 'jenkins --version' } }
    ],
    secondary: [
      { name: 'RestAssured', category: 'API Testing', commands: { macos: 'mvn test', windows: 'mvn test', linux: 'mvn test' } },
      { name: 'Playwright', category: 'Browser Automation', commands: { macos: 'npx playwright test', windows: 'npx playwright test', linux: 'npx playwright test' } },
      { name: 'TestNG', category: 'Test Framework', commands: { macos: 'mvn test', windows: 'mvn test', linux: 'mvn test' } }
    ],
    advanced: [
      { name: 'Allure Reports', category: 'Test Reporting', commands: { macos: 'allure serve', windows: 'allure serve', linux: 'allure serve' } },
      { name: 'SonarQube', category: 'Code Quality', commands: { macos: 'sonar-scanner', windows: 'sonar-scanner.bat', linux: 'sonar-scanner' } }
    ]
  },
  senior: {
    primary: [
      { name: 'K6', category: 'Load Testing', commands: { macos: 'k6 run script.js', windows: 'k6 run script.js', linux: 'k6 run script.js' } },
      { name: 'Lighthouse CI', category: 'Performance Auditing', commands: { macos: 'lhci autorun', windows: 'lhci autorun', linux: 'lhci autorun' } },
      { name: 'Chaos Monkey', category: 'Chaos Testing', commands: { macos: 'chaos-monkey --help', windows: 'chaos-monkey --help', linux: 'chaos-monkey --help' } },
      { name: 'Grafana', category: 'Test Metrics', commands: { macos: 'grafana-server --version', windows: 'grafana-server --version', linux: 'grafana-server --version' } }
    ],
    secondary: [
      { name: 'OWASP ZAP', category: 'Security Testing', commands: { macos: 'zap.sh', windows: 'zap.bat', linux: 'zap.sh' } },
      { name: 'Burp Suite', category: 'Security Testing', commands: { macos: 'java -jar burpsuite.jar', windows: 'java -jar burpsuite.jar', linux: 'java -jar burpsuite.jar' } },
      { name: 'Elasticsearch', category: 'Log Analysis', commands: { macos: 'elasticsearch --version', windows: 'elasticsearch --version', linux: 'elasticsearch --version' } }
    ],
    advanced: [
      { name: 'Gremlin', category: 'Chaos Engineering', commands: { macos: 'gremlin --help', windows: 'gremlin --help', linux: 'gremlin --help' } },
      { name: 'Datadog', category: 'Monitoring', commands: { macos: 'datadog-agent version', windows: 'datadog-agent version', linux: 'datadog-agent version' } }
    ]
  }
};
