import { Routes } from '@angular/router';
import { AppBodyComponent } from 'src/app-body/app-body/app-body.component';
import { AppComponent } from 'src/app/app.component';
import { AwsDynamoDbComponent } from 'src/aws-widgets/aws-dynamo-db/aws-dynamo-db.component';
import { AwsS3Component } from 'src/aws-widgets/aws-s3/aws-s3.component';
import { AwsWelcomeComponent } from 'src/aws-widgets/aws-welcome/aws-welcome.component';
export const routes: Routes = [
  {
    path: 'home',
    component: AwsWelcomeComponent
  },
  {
    path: 's3',
    component: AwsS3Component,
  },
  {
    path: 'dynamo-db',
    component: AwsDynamoDbComponent
  }
  ,
    {
    path: '**',
    redirectTo: 'home',
    pathMatch: 'full'
  },
];