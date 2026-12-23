@isTest
private class JobOpeningApiTest {
    @isTest static void returnsOnlyOpenJobs() {
        insert new List<Job_Opening__c>{
            new Job_Opening__c(Name = 'Open role', Job_Code__c = 'T1', Status__c = 'Open'),
            new Job_Opening__c(Name = 'Closed role', Job_Code__c = 'T2', Status__c = 'Closed')
        };
        RestContext.response = new RestResponse();
        JobOpeningApi.getJobs();
        List<Object> jobs = (List<Object>) JSON.deserializeUntyped(RestContext.response.responseBody.toString());
        Assert.areEqual(1, jobs.size());
    }
}
