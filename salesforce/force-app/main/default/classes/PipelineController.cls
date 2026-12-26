public with sharing class PipelineController {
    @AuraEnabled(cacheable=true)
    public static List<Job_Application__c> getApplications() {
        return [SELECT Id, Name, Status__c, Candidate__r.Name, Job_Opening__r.Name
                FROM Job_Application__c ORDER BY CreatedDate DESC LIMIT 200];
    }
}
