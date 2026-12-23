public with sharing class CandidateTriggerHandler {
    public static void validate(List<Candidate__c> records, Map<Id, SObject> oldMap) {
        CandidateService.blockDuplicateEmails(records, oldMap);
    }
}
