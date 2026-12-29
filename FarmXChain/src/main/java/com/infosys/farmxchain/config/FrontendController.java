package com.infosys.farmxchain.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class FrontendController {
    @GetMapping({"/login", "/register", "/dashboard", "/marketplace", "/farmer-profile",
            "/crop-management", "/admin-dashboard", "/user-management", "/farmer-verification",
            "/statistics", "/admin/orders", "/farmer-list", "/farmers/{id}", "/profile",
            "/orders", "/tracking/{orderId}", "/distributors", "/distributor-dashboard",
            "/earnings", "/retailers", "/consumers"})
    public String frontend() {
        return "forward:/index.html";
    }
}
