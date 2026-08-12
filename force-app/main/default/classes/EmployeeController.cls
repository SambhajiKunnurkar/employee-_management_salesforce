public with sharing class EmployeeController {

    @AuraEnabled(cacheable=true)
    public static List<Employee__c> getEmployees() {
        return [
            SELECT Id, Name, Employee_ID__c, Email__c,
                   Department__c, Phone__c,
                   Salary__c, Date_of_Joining__c
            FROM Employee__c
            ORDER BY CreatedDate DESC
        ];
    }
}