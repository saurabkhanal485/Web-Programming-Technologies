#include<iostream>
#include<string.h>
using namespace std;

void reversestring(char*str){
    char*start=str;
    char*end=str+strlen(str)-1;

    char temp;

    while(start<end){
        temp=*start;
        *start=*end;
        *end=temp;
        start++;
        end--;
    }
};

    int main(){
    char str[100];
        cout<<"original string"<<endl;
        cin>>str;
        

        reversestring(str);

        cout<<"reverse string"<<str<<endl;
        
        return 0;
    }
