import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

import NAME from '@salesforce/schema/Employee__c.Name';
import EMPLOYEE_ID from '@salesforce/schema/Employee__c.Employee_ID__c';
import DEPARTMENT from '@salesforce/schema/Employee__c.Department__c';
import EMAIL from '@salesforce/schema/Employee__c.Email__c';
import PHONE from '@salesforce/schema/Employee__c.Phone__c';
import SALARY from '@salesforce/schema/Employee__c.Salary__c';
import DOJ from '@salesforce/schema/Employee__c.Date_of_Joining__c';

export default class EmployeeForm extends LightningElement {

    fields = [
        NAME,
        EMPLOYEE_ID,
        DEPARTMENT,
        EMAIL,
        PHONE,
        SALARY,
        DOJ
    ];

    handleSuccess() {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Employee Created Successfully',
                variant: 'success'
            })
        );
    }
}