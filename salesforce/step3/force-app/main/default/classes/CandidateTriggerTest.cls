@isTest
private class CandidateTriggerTest {
    @isTest static void blocksDuplicateEmail() {
        insert new Candidate__c(Name = 'A', Email__c = 'a@example.com');
        Database.SaveResult r = Database.insert(new Candidate__c(Name = 'B', Email__c = 'A@example.com'), false);
        Assert.isFalse(r.isSuccess());
    }
}
