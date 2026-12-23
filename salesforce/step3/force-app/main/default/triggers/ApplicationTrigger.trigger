trigger ApplicationTrigger on Job_Application__c (before insert) {
    ApplicationTriggerHandler.beforeInsert(Trigger.new);
}
