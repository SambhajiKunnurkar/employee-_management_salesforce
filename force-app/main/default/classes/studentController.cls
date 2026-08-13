public with sharing class studentController {
    public static List<Student__c> getStudents() {
        return [
            SELECT Id, Name, Phone__c, Course__c, Age__c, Email__c
            FROM Student__c
            ORDER BY CreatedDate DESC
        ];
        



    }
}