public with sharing class ApplicationService {
    public static void setDefaults(List<Job_Application__c> records) {
        for (Job_Application__c a : records) {
            if (a.Application_Date__c == null) a.Application_Date__c = Date.today();
            if (a.Status__c == null) a.Status__c = 'Applied';
        }
    }
    public static void validate(List<Job_Application__c> records) {
        Set<Id> candidateIds = new Set<Id>();
        Set<Id> openingIds = new Set<Id>();
        for (Job_Application__c a : records) {
            candidateIds.add(a.Candidate__c);
            openingIds.add(a.Job_Opening__c);
        }
        Map<Id, Job_Opening__c> openings = ApplicationSelector.openings(openingIds);
        Set<String> used = new Set<String>();
        for (Job_Application__c a : ApplicationSelector.existing(candidateIds, openingIds)) {
            used.add('' + a.Candidate__c + a.Job_Opening__c);
        }
        for (Job_Application__c a : records) {
            if (a.Candidate__c == null || a.Job_Opening__c == null) {
                a.addError('Candidate and Job Opening are required.');
            } else if (openings.get(a.Job_Opening__c)?.Status__c != 'Open') {
                a.addError('This job opening is not open.');
            } else if (!used.add('' + a.Candidate__c + a.Job_Opening__c)) {
                a.addError('This candidate has already applied for this job.');
            }
        }
    }
}
