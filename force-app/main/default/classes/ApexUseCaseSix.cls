public with sharing class ApexUseCaseSix {
    public static void getOldContacts() {
        List<Account> oldAccounts = [SELECT Id , Name FROM Account ORDER BY CreatedDate ASC LIMIT 5];
        for(Account acc : oldAccounts) {
            System.debug('Account Id: ' + acc.Id + ', -Account name: ' + acc.Name ); 
        }
    }
}