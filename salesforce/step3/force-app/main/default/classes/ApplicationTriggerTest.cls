@isTest
private class ApplicationTriggerTest {
    @isTest static void defaultsAndRules() {
        Candidate__c c = new Candidate__c(Name = 'A', Email__c = 'a@example.com');
        insert c;
        Job_Opening__c openJob = new Job_Opening__c(Name = 'Developer', Status__c = 'Open');
        Job_Opening__c closedJob = new Job_Opening__c(Name = 'Tester', Status__c = 'Closed');
        insert new List<Job_Opening__c>{ openJob, closedJob };

        Job_Application__c first = new Job_Application__c(Candidate__c = c.Id, Job_Opening__c = openJob.Id);
        insert first;
        Assert.areEqual('Applied', [SELECT Status__c FROM Job_Application__c WHERE Id = :first.Id].Status__c);

        Assert.isFalse(Database.insert(new Job_Application__c(Candidate__c = c.Id, Job_Opening__c = openJob.Id), false).isSuccess());
        Assert.isFalse(Database.insert(new Job_Application__c(Candidate__c = c.Id, Job_Opening__c = closedJob.Id), false).isSuccess());
        Assert.isFalse(Database.insert(new Job_Application__c(), false).isSuccess());
    }
}
