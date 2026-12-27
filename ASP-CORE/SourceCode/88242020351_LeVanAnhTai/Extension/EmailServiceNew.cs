using System.Net;
using System.Net.Mail;
using System.Text;

namespace _88242020351_LeVanAnhTai.Extension;

public static class EmailServiceNew
{
    public static async Task<bool> SendMailGoogleSmtp(string _from, string _to, string _subject,
        string _body, string _gmailsend, string _gmailpassword)
    {
        MailMessage message = new MailMessage(_from, _to, _subject, _body);
        message.BodyEncoding = Encoding.UTF8;
        message.SubjectEncoding = Encoding.UTF8;
        message.IsBodyHtml = true;
        message.ReplyToList.Add(new MailAddress(_from));
        message.Sender = new MailAddress(_from);

        using var client = new SmtpClient("smtp.gmail.com")
        {
            Port = 587,
            Credentials = new NetworkCredential(_gmailsend, _gmailpassword),
            EnableSsl = true
        };
        try
        {
            await client.SendMailAsync(message);
            return true;
        }
        catch (Exception)
        {
            return false;
        }
    }
}
