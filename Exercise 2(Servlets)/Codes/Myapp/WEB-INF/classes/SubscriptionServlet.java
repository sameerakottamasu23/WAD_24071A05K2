import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class SubscriptionServlet extends HttpServlet {

    public void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        String plan = request.getParameter("plan");
        int amount = 0;

        if (plan.equals("basic")) {
            amount = 0;
        } else if (plan.equals("standard")) {
            amount = 199;
        } else if (plan.equals("premium")) {
            amount = 599;
        }

        out.println("<html><body>");
        out.println("<h2>Selected Plan: " + plan + "</h2>");
        out.println("<h3>Subscription Amount: Rupees: " + amount + "</h3>");
        out.println("<p>@24071A05K2</p>");
        out.println("</body></html>");
    }
}
