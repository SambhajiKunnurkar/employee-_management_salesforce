import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import Name from '@salesforce/schema/Student__c.Name';
import Email from '@salesforce/schema/Student__c.Email__c';
import Phone from '@salesforce/schema/Student__c.Phone__c';
import Course from '@salesforce/schema/Student__c.Course__c';
import age from '@salesforce/schema/Student__c.Age__c';

export default class StudentForm extends LightningElement {
    fields = [Name, Email, Phone, Course, age];

    handleSuccess() {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Student Created',
                message: 'The student record has been created successfully.',
                variant: 'success'
            })
        );
    }
}
