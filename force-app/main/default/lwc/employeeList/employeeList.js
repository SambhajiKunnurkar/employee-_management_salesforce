import { LightningElement, wire } from 'lwc';
import getEmployees from '@salesforce/apex/EmployeeController.getEmployees';

const COLUMNS = [
    { label: 'Name', fieldName: 'Name' },
    { label: 'Employee ID', fieldName: 'Employee_ID__c' },
    { label: 'Department', fieldName: 'Department__c' },
    { label: 'Email', fieldName: 'Email__c' },
    { label: 'Phone', fieldName: 'Phone__c' },
    { label: 'Salary', fieldName: 'Salary__c', type: 'currency' }
];

export default class EmployeeList extends LightningElement {
    columns = COLUMNS;
    employees = [];

    @wire(getEmployees)
    wiredEmployees({ data, error }) {
        if (data) {
            this.employees = data;
        } else if (error) {
            console.error(error);
        }
    }
}