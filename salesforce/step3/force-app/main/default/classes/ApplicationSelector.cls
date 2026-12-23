public with sharing class ApplicationSelector {
    public static Map<Id, Job_Opening__c> openings(Set<Id> ids) {
        return new Map<Id, Job_Opening__c>([SELECT Id, Status__c FROM Job_Opening__c WHERE Id IN :ids]);
    }
    public static List<Job_Application__c> existing(Set<Id> candidateIds, Set<Id> openingIds) {
        return [SELECT Candidate__c, Job_Opening__c FROM Job_Application__c
                WHERE Candidate__c IN :candidateIds AND Job_Opening__c IN :openingIds];
    }
}
