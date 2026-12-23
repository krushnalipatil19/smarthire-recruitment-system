@isTest
private class HRDashboardControllerTest {
    @isTest static void countsRecords() {
        insert new Candidate__c(Name = 'A', Email__c = 'a@example.com');
        insert new Job_Opening__c(Name = 'Developer', Status__c = 'Open');
        Map<String, Integer> stats = HRDashboardController.getStats();
        Assert.areEqual(1, stats.get('candidates'));
        Assert.areEqual(1, stats.get('openJobs'));
        Assert.areEqual(0, stats.get('applications'));
    }
}
