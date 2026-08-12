public with sharing class ApexUseCaseFIve {
    public static void createStudent(String studentName, String studentPhone, String studentEmail) {
        Student__c newStudent = new Student__c();
        newStudent.Name = studentName;
        newStudent.Phone__c = studentPhone;
        newStudent.Email__c = studentEmail;
        insert newStudent;

        System.debug('New student created with Id: ' + newStudent.Id);
        


    }
}