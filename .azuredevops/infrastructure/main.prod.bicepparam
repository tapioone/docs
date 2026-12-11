using 'main.bicep'
param monthlyBudgetAmount = 7
param budgetActionGroupResourceId = '/subscriptions/78557df6-0aaa-4854-ba5b-297e394930b1/resourceGroups/monitoringprodwe01/providers/Microsoft.Insights/actionGroups/agkinners'
param applicationInsightsDailyCapGb = 1

param environmentSuffix = 'prod'
param logAnalyticsWorkspaceResourceId = '/subscriptions/78557df6-0aaa-4854-ba5b-297e394930b1/resourceGroups/globalprodwe01/providers/Microsoft.OperationalInsights/workspaces/lawprodwe01'
param customDomainName = 'developer.tapio.one'
param availabilityTestFrequencyInSeconds = 600
param availabilityTestLocationSet = 'northAndWestEurope'
