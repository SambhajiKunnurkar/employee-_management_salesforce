public with sharing class ApexUseCaseFour {
    public static List<String> getAccountPhone(string accountName) {
        List<String> conPhoneList = new List<String>();

        Account acc = [SELECT Id FROM Account WHERE Name = :accountName LIMIT 1];
        List<Contact> conRecList = [SELECT Phone FROM Contact WHERE AccountId = :acc.Id ];
        for(Contact conRec : conRecList) {
            conPhoneList.add(conRec.Phone);
        }
        return conPhoneList;
        


    }
}
