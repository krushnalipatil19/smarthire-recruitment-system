trigger CandidateTrigger on Candidate__c (before insert, before update) {
    CandidateTriggerHandler.validate(Trigger.new, Trigger.oldMap);
}
