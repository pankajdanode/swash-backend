import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
    constructor(
      private readonly mailerService: MailerService,
      private readonly configService: ConfigService
    ){}

  
  async contactToAdminEmail(contact: any) {
    await this.mailerService.sendMail({
      from: this.configService.get('SMTP_COMPANY_NAME')+ '<'+this.configService.get('SMTP_EMAIL_FROM')+'>',
      to: this.configService.get('SMTP_EMAIL_TO_ADMIN'), // recipient's email
      subject: this.configService.get('SMTP_EMAIL_SUBJECT')+' - Contact Details Received',
      template: './contact-admin', // Template file name
      context: {
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        message: contact.message,
        headerUrl: this.configService.get('APP_URL_FRONTEND'),
      },
    });
  }

  async contactWelcomeEmail(contact: any) {
    await this.mailerService.sendMail({
      from: this.configService.get('SMTP_COMPANY_NAME')+ '<'+this.configService.get('SMTP_EMAIL_FROM')+'>',
      to: contact.email,
      subject: this.configService.get('SMTP_EMAIL_SUBJECT')+' - Welcome to Our Service!',
      template: './contact-welcome', // Path to the template (without .hbs extension)
      context: {
        name: contact.name, // Pass variables to the template
        email: contact.email,
        phone: contact.phone,
        message: contact.message,
        headerUrl: this.configService.get('APP_URL_FRONTEND'),
      },
    });
  }

  async sendVerificationEmail(user: any, verificationUrl: string) {
    await this.mailerService.sendMail({
      from: this.configService.get('SMTP_COMPANY_NAME')+ '<'+this.configService.get('SMTP_EMAIL_FROM')+'>',
      to: user.email, // recipient's email
      subject: this.configService.get('SMTP_EMAIL_SUBJECT')+' - Verify Your Email',
      template: './verify-email', // Template file name
      context: {
        name: user.name,
        email: user.email,
        verificationUrl, // the verification link
        headerUrl: this.configService.get('APP_URL_FRONTEND'),
      },
    });
  }

  async sendEmailConfirmation(contact: any) {
    await this.mailerService.sendMail({
      from: `"Swash Infotech" <this.configService.get('SMTP_EMAIL_FROM')>`,
      to: this.configService.get('SMTP_EMAIL_TO_ADMIN'), // recipient's email
      subject: this.configService.get('SMTP_EMAIL_SUBJECT')+' - Contact Details Received',
      template: './confirmation', // Template file name
      context: {
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        message: contact.message,
        headerUrl: this.configService.get('APP_URL_FRONTEND'),
      },
    });
  } 


}
