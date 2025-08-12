import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-aws-s3',
  templateUrl: './aws-s3.component.html',
  styleUrls: ['./aws-s3.component.scss']
})
export class AwsS3Component implements OnInit{
date: any;
constructor(private route: ActivatedRoute){}
  ngOnInit(): void {
  this.date = history.state.date
  }
}
