param logAnalyticsWorkspaceResourceId string
param environmentSuffix string
param applicationInsightsDailyCapGb int
param customDomainName string

param location string = resourceGroup().location
param availabilityTestFrequencyInSeconds int
param availabilityTestLocationSet 'northAndWestEurope' | 'northEurope'
param monthlyBudgetAmount int
param budgetActionGroupResourceId string

module resourceGroupMonthlyCostBudget 'br:crtapiobicep.azurecr.io/resource-group-monthly-cost-budget:1.0.0' = {
  params: {
    alertNamePrefix: toUpper(resourceGroup().name)
    monthlyBudgetAmount: monthlyBudgetAmount
    budgetActionGroupResourceId: budgetActionGroupResourceId
  }
}

var productPrefix = 'docs'

module appInsights 'br:crtapiobicep.azurecr.io/application-insights:1.3.0' = {
  params: {
    logAnalyticsWorkspaceResourceId: logAnalyticsWorkspaceResourceId
    pricingPlanProperties: {
      cap: applicationInsightsDailyCapGb
      stopSendNotificationWhenHitCap: false
    }
    nameSuffix: '${productPrefix}${environmentSuffix}'
    location: location
  }
}

module staticWebApp 'br:crtapiobicep.azurecr.io/static-web-app:2.1.0' = {
  params: {
    branch: 'master'
    nameSuffix: '${productPrefix}${environmentSuffix}'
    repositoryUrl: 'https://github.com/tapioone/docs'
    skuTier: 'Free'
    customDomainName: customDomainName
    location: location
  }
}

module alerts 'modules/alerts.bicep' = {
  params: {
    appInsightsName: appInsights.outputs.name
    staticWebAppName: staticWebApp.outputs.name
    customDomainName: customDomainName
    location: location
    availabilityTestFrequencyInSeconds: availabilityTestFrequencyInSeconds
    availabilityTestLocationSet: availabilityTestLocationSet
  }
}
