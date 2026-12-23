public with sharing class CandidateSelector {
    public static List<Candidate__c> byEmails(Set<String> emails) {
        return [SELECT Id, Email__c FROM Candidate__c WHERE Email__c IN :emails];
    }
}
