public with sharing class ApplicationTriggerHandler {
    public static void beforeInsert(List<Job_Application__c> records) {
        ApplicationService.setDefaults(records);
        ApplicationService.validate(records);
    }
}
