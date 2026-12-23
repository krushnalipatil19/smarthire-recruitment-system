@RestResource(urlMapping='/jobs')
global without sharing class JobOpeningApi {
    // Public read-only list: only Open jobs and only fields safe to show on the website
    @HttpGet
    global static void getJobs() {
        List<Map<String, Object>> jobs = new List<Map<String, Object>>();
        for (Job_Opening__c j : [SELECT Name, Job_Code__c, Department__c, Location__c, Experience_Required__c,
                Required_Skills__c, Job_Description__c FROM Job_Opening__c
                WHERE Status__c = 'Open' AND Job_Code__c != null ORDER BY CreatedDate DESC LIMIT 100]) {
            jobs.add(new Map<String, Object>{
                'code' => j.Job_Code__c, 'title' => j.Name, 'department' => j.Department__c,
                'location' => j.Location__c, 'experience' => j.Experience_Required__c,
                'skills' => j.Required_Skills__c, 'description' => j.Job_Description__c
            });
        }
        RestContext.response.addHeader('Content-Type', 'application/json');
        RestContext.response.responseBody = Blob.valueOf(JSON.serialize(jobs));
    }
}
