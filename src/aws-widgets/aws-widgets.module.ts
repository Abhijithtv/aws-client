import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AwsS3Component } from './aws-s3/aws-s3.component';
import { AwsDynamoDbComponent } from './aws-dynamo-db/aws-dynamo-db.component';
import { AwsEc2Component } from './aws-ec2/aws-ec2.component';
import { AwsWelcomeComponent } from './aws-welcome/aws-welcome.component';



@NgModule({
  declarations: [
    AwsS3Component,
    AwsDynamoDbComponent,
    AwsEc2Component,
    AwsWelcomeComponent
  ],
  imports: [
    CommonModule
  ]
})
export class AwsWidgetsModule { }
