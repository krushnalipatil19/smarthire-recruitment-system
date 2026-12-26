@isTest
private class PipelineControllerTest {
    @isTest static void returnsApplications() {
        Candidate__c c = new Candidate__c(Name = 'A', Email__c = 'a@example.com');
        insert c;
        Job_Opening__c j = new Job_Opening__c(Name = 'Developer', Status__c = 'Open');
        insert j;
        insert new Job_Application__c(Candidate__c = c.Id, Job_Opening__c = j.Id);
        Assert.areEqual(1, PipelineController.getApplications().size());
    }
}
