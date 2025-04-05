
import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarHeader, 
  SidebarContent, 
  SidebarFooter, 
  SidebarMenu, 
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Heart, LayoutDashboard, LogOut, Cat, UsersRound, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

const AdminLayout = () => {
  const navigate = useNavigate();
  
  // Verificar se o usuário está autenticado
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("adminAuthenticated") === "true";
    if (!isAuthenticated) {
      navigate("/admin/login");
      toast.error("Você precisa estar logado para acessar esta página");
    }
  }, [navigate]);
  
  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminAuthenticated");
    toast.success("Logout realizado com sucesso");
    navigate("/admin/login");
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <Sidebar side="left" variant="sidebar" collapsible="icon">
          <SidebarHeader>
            <div className="flex items-center gap-2 px-4 h-14">
              <Heart className="h-6 w-6 text-orange-500" />
              <span className="font-bold text-lg">Admin Panel</span>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Dashboard">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => navigate("/admin/dashboard")}
                  >
                    <LayoutDashboard className="mr-2 h-5 w-5" />
                    <span>Dashboard</span>
                  </Button>
                </SidebarMenuButton>
              </SidebarMenuItem>
              
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Animais">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => navigate("/admin/animals")}
                  >
                    <Cat className="mr-2 h-5 w-5" />
                    <span>Animais</span>
                  </Button>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Heróis">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => navigate("/admin/heroes")}
                  >
                    <ShieldCheck className="mr-2 h-5 w-5" />
                    <span>Heróis</span>
                  </Button>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Apoiadores">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => navigate("/admin/supporters")}
                  >
                    <UsersRound className="mr-2 h-5 w-5" />
                    <span>Apoiadores</span>
                  </Button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          
          <SidebarFooter>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-5 w-5" />
              <span>Sair</span>
            </Button>
          </SidebarFooter>
        </Sidebar>
        
        <div className="flex-1 p-6">
          <div className="flex items-center mb-8">
            <SidebarTrigger className="mr-4" />
            <h1 className="text-2xl font-bold">Painel Administrativo</h1>
          </div>
          <Outlet />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;
