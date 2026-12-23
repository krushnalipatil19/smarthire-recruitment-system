public with sharing class CandidateService {
    public static void blockDuplicateEmails(List<Candidate__c> records, Map<Id, SObject> oldMap) {
        Map<String, Candidate__c> incoming = new Map<String, Candidate__c>();
        for (Candidate__c c : records) {
            if (String.isBlank(c.Email__c)) continue;
            String key = c.Email__c.toLowerCase();
            if (oldMap != null && key == ((String) oldMap.get(c.Id).get('Email__c'))?.toLowerCase()) continue;
            if (incoming.containsKey(key)) c.Email__c.addError('Duplicate email in this batch.');
            else incoming.put(key, c);
        }
        if (incoming.isEmpty()) return;
        for (Candidate__c existing : CandidateSelector.byEmails(incoming.keySet())) {
            Candidate__c c = incoming.get(existing.Email__c.toLowerCase());
            if (c != null && c.Id != existing.Id) c.Email__c.addError('A candidate with this email already exists.');
        }
    }
}
