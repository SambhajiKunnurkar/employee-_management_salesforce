import { LightningElement, wire } from 'lwc';
import getStudents from '@salesforce/apex/studentController.getStudents';

const COLUMNS = [
    {label: 'Id', fieldName: 'Id'},
    { label: 'Name', fieldName: 'Name' },
    { label: 'Email', fieldName: 'Email__c' },
    { label: 'Phone', fieldName: 'Phone__c' },
    { label: 'Course', fieldName: 'Course__c' },
    { label: 'Age', fieldName: 'Age__c' }
];


export default class StudentList extends LightningElement {
    columns = COLUMNS;

    students = [];
    @wire(getStudents)
    wiredStudents({ data, error }) {
        if (data) {
            this.students = data;
        } else if (error) {
           console.error(error);
        }
    }



}