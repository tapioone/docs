using 'main.bicep'
param monthlyBudgetAmount = 3
param budgetActionGroupResourceId = '/subscriptions/52733b95-73f4-443e-8cf5-52bd637fe565/resourceGroups/monitoringint/providers/Microsoft.Insights/actionGroups/agkinners'
param applicationInsightsDailyCapGb = 1

param environmentSuffix = 'preview'
param logAnalyticsWorkspaceResourceId = '/subscriptions/52733b95-73f4-443e-8cf5-52bd637fe565/resourcegroups/globalint/providers/microsoft.operationalinsights/workspaces/lawint'
param customDomainName = 'preview.developer.tapio.one'
param availabilityTestFrequencyInSeconds = 900
param availabilityTestLocationSet = 'northEurope'
