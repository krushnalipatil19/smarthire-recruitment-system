public with sharing class HRDashboardController {
    @AuraEnabled(cacheable=true)
    public static Map<String, Integer> getStats() {
        return new Map<String, Integer>{
            'candidates' => [SELECT COUNT() FROM Candidate__c],
            'openJobs' => [SELECT COUNT() FROM Job_Opening__c WHERE Status__c = 'Open'],
            'applications' => [SELECT COUNT() FROM Job_Application__c],
            'selected' => [SELECT COUNT() FROM Job_Application__c WHERE Status__c = 'Selected'],
            'interviews' => [SELECT COUNT() FROM Interview__c]
        };
    }
}
