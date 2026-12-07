param appInsightsName string
param staticWebAppName string
param customDomainName string

param location string = resourceGroup().location
param availabilityTestFrequencyInSeconds int
param availabilityTestLocationSet 'northAndWestEurope' | 'northEurope'

import { northAndWestEuropeTestLocations, northEuropeTestLocations } from 'br:crtapiobicep.azurecr.io/availability-standard-test:2.0.1'

var alertNamePrefix = 'DEVELOPER'
var availabilityTestLocationIds = availabilityTestLocationSet == 'northAndWestEurope' ? northAndWestEuropeTestLocations : northEuropeTestLocations

var disabledSmartDetectorConfig = {
  enabled: false
  severity: 'Sev3'
}

module smartDetectionAlerts 'br:crtapiobicep.azurecr.io/smart-detection-alerts:1.0.0' = {
  params: {
    alertNamePrefix: alertNamePrefix
    applicationInsightsName: appInsightsName
    failureAnomalies: disabledSmartDetectorConfig
    requestPerformanceDegradationConfig: disabledSmartDetectorConfig
    dependencyPerformanceDegradationConfig: disabledSmartDetectorConfig
    traceSeverityDegradationConfig: disabledSmartDetectorConfig
    exceptionVolumeChangedConfig: disabledSmartDetectorConfig
    memoryLeakConfig: disabledSmartDetectorConfig
  }
}

module availabilityTest 'br:crtapiobicep.azurecr.io/availability-standard-test:2.0.1' = {
  params: {
    nameSuffix: staticWebAppName
    appInsightsName: appInsightsName
    testUrl: 'https://${customDomainName}'
    resourceLocation: location
    frequencyInSeconds: availabilityTestFrequencyInSeconds
    testLocationIds: availabilityTestLocationIds
  }
}
