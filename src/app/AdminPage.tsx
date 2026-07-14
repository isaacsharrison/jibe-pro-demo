import { useState } from 'react';
import { Search, Download } from 'lucide-react';
import * as XLSX from 'xlsx';

interface User {
  name: string;
  role: 'Agent' | 'Supervisor' | 'Manager' | 'Admin' | 'SuperAdmin';
  team: string;
  userName?: string;
  hireDate?: string;
}

export default function AdminPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showActive, setShowActive] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editedUser, setEditedUser] = useState<User | null>(null);
  const [teamSearchQuery, setTeamSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    team: '',
    role: 'Agent' as 'Agent' | 'Supervisor' | 'Manager' | 'Admin' | 'SuperAdmin'
  });
  const [showNewTeamModal, setShowNewTeamModal] = useState(false);
  const [newTeam, setNewTeam] = useState({
    name: '',
    manager: ''
  });

  // Generate username from name
  const generateUserName = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '.') + '@bm-mail.ubiquitygs.com';
  };

  // Generate random hire date between 2023 and 2024
  const generateHireDate = () => {
    const year = Math.random() > 0.5 ? 2023 : 2024;
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Get access level based on role
  const getAccessLevel = (role: 'Agent' | 'Supervisor' | 'Manager' | 'Admin' | 'SuperAdmin') => {
    if (role === 'Agent') return 'Self Only';
    if (role === 'Supervisor') return 'Team';
    if (role === 'Manager') return 'Supervisors';
    if (role === 'Admin') return 'Full Access';
    if (role === 'SuperAdmin') return 'Full Access';
    return 'Self Only';
  };

  // Get access sort value
  const getAccessSortValue = (role: 'Agent' | 'Supervisor' | 'Manager' | 'Admin' | 'SuperAdmin') => {
    if (role === 'Agent') return 1;
    if (role === 'Supervisor') return 2;
    if (role === 'Manager') return 3;
    if (role === 'Admin') return 4;
    if (role === 'SuperAdmin') return 5;
    return 0;
  };

  // Handle sort
  const handleSort = (column: string) => {
    const newDirection = sortColumn === column && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortColumn(column);
    setSortDirection(newDirection);
  };

  // All users data combining agents, supervisors, managers, and executive
  const allUsers: User[] = [
    // Agents
    { name: 'Juan Dela Cruz', role: 'Agent', team: 'Ali Said' },
    { name: 'Maria Santos', role: 'Agent', team: 'Sara Ali' },
    { name: 'Jose Ramirez', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Ana Lopez', role: 'Agent', team: 'Maya Samir' },
    { name: 'Miguel Reyes', role: 'Agent', team: 'Karim Adel' },
    { name: 'Carla Mendoza', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Daniel Cruz', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Patricia Flores', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Roberto Garcia', role: 'Agent', team: 'Ali Said' },
    { name: 'Liza Bautista', role: 'Agent', team: 'Sara Ali' },
    { name: 'Antonio Villanueva', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Sofia Navarro', role: 'Agent', team: 'Maya Samir' },
    { name: 'Ramon Castillo', role: 'Agent', team: 'Karim Adel' },
    { name: 'Erika Valdez', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Mark Aquino', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Jasmine Rojas', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Luis Ortega', role: 'Agent', team: 'Ali Said' },
    { name: 'Michelle Panganiban', role: 'Agent', team: 'Sara Ali' },
    { name: 'Eduardo Macapagal', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Nina Tolentino', role: 'Agent', team: 'Maya Samir' },
    { name: 'Paolo Hernandez', role: 'Agent', team: 'Karim Adel' },
    { name: 'Kristine Abad', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Victor Morales', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Angelica Fajardo', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Francis Domingo', role: 'Agent', team: 'Ali Said' },
    { name: 'Rowena Alonzo', role: 'Agent', team: 'Sara Ali' },
    { name: 'Ryan Pascual', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Katrina Lim', role: 'Agent', team: 'Maya Samir' },
    { name: 'Noel Salazar', role: 'Agent', team: 'Karim Adel' },
    { name: 'Bianca Chua', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Jerome Evangelista', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Maricel De Guzman', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Alvin Manalo', role: 'Agent', team: 'Ali Said' },
    { name: 'Rochelle Espinoza', role: 'Agent', team: 'Sara Ali' },
    { name: 'Carlo Ibarra', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Denise Uy', role: 'Agent', team: 'Maya Samir' },
    { name: 'Patrick Soriano', role: 'Agent', team: 'Karim Adel' },
    { name: 'May Ann Corpuz', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Jeffrey Monteverde', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Hannah Co', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Benigno Lacson', role: 'Agent', team: 'Ali Said' },
    { name: 'Clarissa Go', role: 'Agent', team: 'Sara Ali' },
    { name: 'Renato Fabella', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Joanna Tan', role: 'Agent', team: 'Maya Samir' },
    { name: 'Kenneth Maliksi', role: 'Agent', team: 'Karim Adel' },
    { name: 'Sheryl Andrada', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Oscar Esguerra', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Pauline Sy', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Adrian Yap', role: 'Agent', team: 'Ali Said' },
    { name: 'Cynthia Beltran', role: 'Agent', team: 'Sara Ali' },
    { name: 'Ferdinand Del Rosario', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Tricia Pineda', role: 'Agent', team: 'Maya Samir' },
    { name: 'Allan Jimenez', role: 'Agent', team: 'Karim Adel' },
    { name: 'Rosemarie Quinto', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Marvin Alcantara', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Ivy Angeles', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Leo Caballero', role: 'Agent', team: 'Ali Said' },
    { name: 'Mylene Roxas', role: 'Agent', team: 'Sara Ali' },
    { name: 'Gilbert Madarang', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Aileen Tiongson', role: 'Agent', team: 'Maya Samir' },
    { name: 'Armando de la Peña', role: 'Agent', team: 'Karim Adel' },
    { name: 'Faith Lumibao', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Bryan Carpio', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Janine Escobar', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Nelson Balagtas', role: 'Agent', team: 'Ali Said' },
    { name: 'Peachy Ong', role: 'Agent', team: 'Sara Ali' },
    { name: 'Roland Samar', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Kristel Cunanan', role: 'Agent', team: 'Maya Samir' },
    { name: 'Dominic Estrella', role: 'Agent', team: 'Karim Adel' },
    { name: 'Valerie Legaspi', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Enrique San Pedro', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Melissa Borja', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Alfred Dizon', role: 'Agent', team: 'Ali Said' },
    { name: 'Kayla Medrano', role: 'Agent', team: 'Sara Ali' },
    { name: 'Ruben Hilario', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Cherry Mae Yumul', role: 'Agent', team: 'Maya Samir' },
    { name: 'Timothy Villamor', role: 'Agent', team: 'Karim Adel' },
    { name: 'Phoebe Katigbak', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Arnel Bayani', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Louisa Montemayor', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Cesar Malabanan', role: 'Agent', team: 'Ali Said' },
    { name: 'Rica Araneta', role: 'Agent', team: 'Sara Ali' },
    { name: 'Joel Natividad', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Bernadette Lacuesta', role: 'Agent', team: 'Maya Samir' },
    { name: 'Ivan Pagdanganan', role: 'Agent', team: 'Karim Adel' },
    { name: 'Tessa Marasigan', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Sonny Magbanua', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Camille Recto', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Oscar Pilapil', role: 'Agent', team: 'Ali Said' },
    { name: 'Joy Ann Banzon', role: 'Agent', team: 'Sara Ali' },
    { name: 'Rodrigo Magsaysay', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Sheena Gatchalian', role: 'Agent', team: 'Maya Samir' },
    { name: 'Wilfredo Cordero', role: 'Agent', team: 'Karim Adel' },
    { name: 'Abby Ladrido', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Stefan Vergara', role: 'Agent', team: 'Tarek Nabil' },
    { name: 'Danica Laurel', role: 'Agent', team: 'Lina Yasin' },
    { name: 'Reynaldo Dimaculangan', role: 'Agent', team: 'Ali Said' },
    { name: 'Patrice Yulo', role: 'Agent', team: 'Sara Ali' },
    { name: 'Christopher Caluag', role: 'Agent', team: 'Hassan Ahmed' },
    { name: 'Monique Baltazar', role: 'Agent', team: 'Maya Samir' },
    { name: 'Angelo Matias', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Gina Posadas', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Ronnie Magno', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Jackie Arellano', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Emilio Sevilla', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Cecilia Delos Santos', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Dennis Cayetano', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Grace Tuazon', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Edgar Gonzaga', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Marites Alcala', role: 'Agent', team: 'Omar Hassan' },
    { name: 'Ramon Ocampo', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Josie Villarin', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Danilo Padilla', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Elvira Cortez', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Nestor Briones', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Teresita Marquez', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Salvador Velasco', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Linda Buenaventura', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Alfredo Galang', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Lourdes Samson', role: 'Agent', team: 'Zainab Khalil' },
    { name: 'Ricardo Sarmiento', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Delia Palacio', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Eduardo Esguerra', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Aurora Lazaro', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Edmundo Solis', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Norma Valenzuela', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Ernesto Dimaano', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Consuelo Manalansan', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Herminio Pagtakhan', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Rosario Salonga', role: 'Agent', team: 'Amina Mansour' },
    { name: 'Felipe Tolentino', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Leticia Buenaflor', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Gerardo Agcaoili', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Carmela Dimayuga', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Lorenzo Suarez', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Visitacion Trinidad', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Rodrigo Lanuza', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Remedios Montano', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Eusebio Bernardo', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Corazon Paredes', role: 'Agent', team: 'Yusuf Rahman' },
    { name: 'Virgilio Mercado', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Milagros Villarosa', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Leonilo Custodio', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Soledad Enriquez', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Remigio Bonifacio', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Presentacion Guevarra', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Amadeo Victorino', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Felicidad Medina', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Severino Paguio', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Esmeralda Guiao', role: 'Agent', team: 'Leila Abbas' },
    { name: 'Dionisio Abella', role: 'Agent', team: 'Sara Ali' },
    { name: 'Asuncion Gonzales', role: 'Agent', team: 'Sara Ali' },
    { name: 'Manolo Sicat', role: 'Agent', team: 'Sara Ali' },
    { name: 'Fidel Manalo', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Mercedes Umali', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Leopoldo Capili', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Juanita Samaniego', role: 'Agent', team: 'Nadia Fathi' },
    { name: 'Gregorio Pangilinan', role: 'Agent', team: 'Ibrahim Saleh' },
    { name: 'Encarnacion Santos', role: 'Agent', team: 'Ibrahim Saleh' },
    { name: 'Quirino Ferrer', role: 'Agent', team: 'Ibrahim Saleh' },
    { name: 'Zenaida Ocampo', role: 'Agent', team: 'Ibrahim Saleh' },
    { name: 'Perfecto Magpayo', role: 'Agent', team: 'Maryam Rashid' },
    { name: 'Purificacion Galvan', role: 'Agent', team: 'Maryam Rashid' },
    { name: 'Teofilo Serrano', role: 'Agent', team: 'Maryam Rashid' },
    { name: 'Dolores Villegas', role: 'Agent', team: 'Maryam Rashid' },
    { name: 'Cornelio Amador', role: 'Agent', team: 'Khalid Zahra' },
    { name: 'Concepcion Tapia', role: 'Agent', team: 'Khalid Zahra' },
    { name: 'Isabelo Bautista', role: 'Agent', team: 'Khalid Zahra' },
    { name: 'Amparo Agbayani', role: 'Agent', team: 'Khalid Zahra' },
    { name: 'Moises Mendoza', role: 'Agent', team: 'Samira Noor' },
    { name: 'Clarita Velasquez', role: 'Agent', team: 'Samira Noor' },
    { name: 'Mariano Alcantara', role: 'Agent', team: 'Samira Noor' },
    { name: 'Rosalinda Ramos', role: 'Agent', team: 'Samira Noor' },
    { name: 'Bonifacio Rivera', role: 'Agent', team: 'Rashid Majid' },
    { name: 'Irene Dizon', role: 'Agent', team: 'Rashid Majid' },
    { name: 'Crisanto Salcedo', role: 'Agent', team: 'Rashid Majid' },
    { name: 'Pacita Aguilar', role: 'Agent', team: 'Rashid Majid' },
    { name: 'Apolinario Cruz', role: 'Agent', team: 'Layla Aziz' },
    { name: 'Araceli Dela Rosa', role: 'Agent', team: 'Layla Aziz' },
    { name: 'Clemente Pimentel', role: 'Agent', team: 'Layla Aziz' },
    { name: 'Evangeline Arcilla', role: 'Agent', team: 'Layla Aziz' },
    { name: 'Proceso Villa', role: 'Agent', team: 'Hamza Bakr' },
    { name: 'Esperanza Cuevas', role: 'Agent', team: 'Hamza Bakr' },
    { name: 'Victorino Ayala', role: 'Agent', team: 'Hamza Bakr' },
    { name: 'Trinidad Castañeda', role: 'Agent', team: 'Hamza Bakr' },
    { name: 'Marcelino Adriano', role: 'Agent', team: 'Asma Qasim' },
    { name: 'Imelda Sandoval', role: 'Agent', team: 'Asma Qasim' },
    { name: 'Florencio Datu', role: 'Agent', team: 'Asma Qasim' },
    { name: 'Maxima Estrada', role: 'Agent', team: 'Asma Qasim' },
    { name: 'Simplicio Madrigal', role: 'Agent', team: 'Tariq Farah' },
    { name: 'Benita Pereira', role: 'Agent', team: 'Tariq Farah' },
    { name: 'Hilario Tamayo', role: 'Agent', team: 'Tariq Farah' },
    { name: 'Jovita Mateo', role: 'Agent', team: 'Tariq Farah' },
    { name: 'Esteban Fernandez', role: 'Agent', team: 'Huda Jamil' },
    { name: 'Felisa Bernal', role: 'Agent', team: 'Huda Jamil' },
    { name: 'Artemio Castillo', role: 'Agent', team: 'Huda Jamil' },
    { name: 'Paz Reyes', role: 'Agent', team: 'Huda Jamil' },
    
    // Supervisors
    { name: 'Ali Said', role: 'Supervisor', team: 'Lena Moore' },
    { name: 'Sara Ali', role: 'Supervisor', team: 'Alex Carter' },
    { name: 'Hassan Ahmed', role: 'Supervisor', team: 'Maya Stone' },
    { name: 'Maya Samir', role: 'Supervisor', team: 'Lena Moore' },
    { name: 'Karim Adel', role: 'Supervisor', team: 'Evan Cole' },
    { name: 'Nadia Fathi', role: 'Supervisor', team: 'Alex Carter' },
    { name: 'Tarek Nabil', role: 'Supervisor', team: 'Maya Stone' },
    { name: 'Lina Yasin', role: 'Supervisor', team: 'Evan Cole' },
    { name: 'Omar Hassan', role: 'Supervisor', team: 'Alex Carter' },
    { name: 'Zainab Khalil', role: 'Supervisor', team: 'Alex Carter' },
    { name: 'Amina Mansour', role: 'Supervisor', team: 'Alex Carter' },
    { name: 'Yusuf Rahman', role: 'Supervisor', team: 'Alex Carter' },
    { name: 'Leila Abbas', role: 'Supervisor', team: 'Alex Carter' },
    { name: 'Ibrahim Saleh', role: 'Supervisor', team: 'Lena Moore' },
    { name: 'Maryam Rashid', role: 'Supervisor', team: 'Maya Stone' },
    { name: 'Khalid Zahra', role: 'Supervisor', team: 'Evan Cole' },
    { name: 'Samira Noor', role: 'Supervisor', team: 'Lena Moore' },
    { name: 'Rashid Majid', role: 'Supervisor', team: 'Maya Stone' },
    { name: 'Layla Aziz', role: 'Supervisor', team: 'Evan Cole' },
    { name: 'Hamza Bakr', role: 'Supervisor', team: 'Lena Moore' },
    { name: 'Asma Qasim', role: 'Supervisor', team: 'Maya Stone' },
    { name: 'Tariq Farah', role: 'Supervisor', team: 'Evan Cole' },
    { name: 'Huda Jamil', role: 'Supervisor', team: 'Lena Moore' },
    
    // Managers
    { name: 'Lena Moore', role: 'Manager', team: 'Jake Raska' },
    { name: 'Alex Carter', role: 'Manager', team: 'Jake Raska' },
    { name: 'Maya Stone', role: 'Manager', team: 'Jake Raska' },
    { name: 'Evan Cole', role: 'Manager', team: 'Jake Raska' },
    
    // Executive
    { name: 'Jake Raska', role: 'Admin', team: '-' },
  ];

  // All team names (supervisors and managers)
  const allTeamNames = [
    'Ali Said',
    'Sara Ali', 
    'Hassan Ahmed',
    'Maya Samir',
    'Karim Adel',
    'Nadia Fathi',
    'Tarek Nabil',
    'Lina Yasin',
    'Lena Moore',
    'Alex Carter',
    'Maya Stone',
    'Evan Cole',
    'Jake Raska',
    'Omar Hassan',
    'Zainab Khalil',
    'Amina Mansour',
    'Yusuf Rahman',
    'Leila Abbas',
    'Ibrahim Saleh',
    'Maryam Rashid',
    'Khalid Zahra',
    'Samira Noor',
    'Rashid Majid',
    'Layla Aziz',
    'Hamza Bakr',
    'Asma Qasim',
    'Tariq Farah',
    'Huda Jamil'
  ];

  // Managers only
  const managerNames = [
    'Lena Moore',
    'Alex Carter',
    'Maya Stone',
    'Evan Cole'
  ];

  // Filter users based on search query
  const filteredUsers = allUsers.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortColumn) return 0;
    
    let aValue = a[sortColumn as keyof User] || '';
    let bValue = b[sortColumn as keyof User] || '';
    
    if (typeof aValue === 'string') aValue = aValue.toLowerCase();
    if (typeof bValue === 'string') bValue = bValue.toLowerCase();
    
    if (sortColumn === 'role') {
      aValue = getAccessSortValue(a.role);
      bValue = getAccessSortValue(b.role);
    }
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedUsers.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentUsers = sortedUsers.slice(startIndex, endIndex);

  // Handle edit user
  const handleEditUser = (user: User) => {
    const userWithDetails = {
      ...user,
      userName: generateUserName(user.name),
      hireDate: generateHireDate()
    };
    setSelectedUser(userWithDetails);
    setEditedUser(userWithDetails);
  };

  // Filter teams based on search
  const filteredTeams = allTeamNames.filter(team =>
    team.toLowerCase().includes(teamSearchQuery.toLowerCase())
  );

  // Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredUsers);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');
    XLSX.writeFile(workbook, 'users.xlsx');
  };

  return (
    <div 
      className="flex-1 ml-0 lg:ml-[198px] bg-white min-h-screen relative"
      onClick={() => {
        if (selectedUser) {
          setSelectedUser(null);
          setEditedUser(null);
          setTeamSearchQuery('');
        }
      }}
    >
      <div className="max-w-[1400px] px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-[24px] font-normal" style={{ color: '#0076CE' }}>
              All Users <span className="text-gray-500">({filteredUsers.length} users)</span>
            </h1>
            <button 
              onClick={() => setShowNewUserModal(true)}
              className="px-4 py-2 text-white text-[13px] rounded-md hover:opacity-90" 
              style={{ backgroundColor: '#0076CE' }}
            >
              New User
            </button>
            <button 
              onClick={() => setShowNewTeamModal(true)}
              className="px-4 py-2 text-white text-[13px] rounded-md hover:opacity-90" 
              style={{ backgroundColor: '#0076CE' }}
            >
              New Team
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Toggle */}
            <div className="flex items-center bg-gray-100 rounded-md p-1">
              <button
                onClick={() => setShowActive(true)}
                className={`px-4 py-1.5 text-[13px] rounded ${
                  showActive ? 'text-white' : 'text-gray-600'
                }`}
                style={showActive ? { backgroundColor: '#0076CE' } : {}}
              >
                Show Active
              </button>
              <button
                onClick={() => setShowActive(false)}
                className={`px-4 py-1.5 text-[13px] rounded ${
                  !showActive ? 'text-white' : 'text-gray-600'
                }`}
                style={!showActive ? { backgroundColor: '#0076CE' } : {}}
              >
                Show All
              </button>
            </div>
            
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search user name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-10 py-2 border border-gray-300 rounded-md text-[13px] w-64 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
            
            {/* Export */}
            <button 
              onClick={exportToExcel}
              className="px-4 py-2 text-white text-[13px] rounded-md hover:opacity-90 flex items-center gap-2"
              style={{ backgroundColor: '#0076CE' }}
            >
              Export
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-md">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-3 px-4 text-[13px] font-semibold cursor-pointer w-[25%]" style={{ color: '#0076CE' }} onClick={() => handleSort('name')}>
                  Name {sortColumn === 'name' && (sortDirection === 'asc' ? '▲' : '▼')}
                </th>
                <th className="text-left py-3 px-4 text-[13px] font-semibold cursor-pointer w-[15%]" style={{ color: '#0076CE' }} onClick={() => handleSort('role')}>
                  Role {sortColumn === 'role' && (sortDirection === 'asc' ? '▲' : '▼')}
                </th>
                <th className="text-left py-3 px-4 text-[13px] font-semibold cursor-pointer w-[20%]" style={{ color: '#0076CE' }} onClick={() => handleSort('team')}>
                  Team {sortColumn === 'team' && (sortDirection === 'asc' ? '▲' : '▼')}
                </th>
                <th className="text-left py-3 px-4 text-[13px] font-semibold cursor-pointer w-[15%]" style={{ color: '#0076CE' }} onClick={() => handleSort('role')}>
                  Access {sortColumn === 'role' && (sortDirection === 'asc' ? '▲' : '▼')}
                </th>
                <th className="text-left py-3 px-4 text-[13px] font-semibold w-[25%]" style={{ color: '#0076CE' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user, index) => (
                <tr key={`${user.name}-${index}`} className={index < currentUsers.length - 1 ? 'border-b border-gray-200' : ''}>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <circle cx="10" cy="8" r="4" fill="#94a3b8" />
                          <path d="M4 18c0-3.314 2.686-6 6-6s6 2.686 6 6" fill="#94a3b8" />
                        </svg>
                      </div>
                      <span className="text-[13px]">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-[13px]">{user.role}</td>
                  <td className="py-4 px-4 text-[13px]">{user.team}</td>
                  <td className="py-4 px-4 text-[13px]">{getAccessLevel(user.role)}</td>
                  <td className="py-4 px-4">
                    <button 
                      onClick={() => handleEditUser(user)}
                      className="px-4 py-1.5 text-white text-[12px] rounded hover:opacity-90"
                      style={{ backgroundColor: '#0076CE' }}
                    >
                      View/Edit Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4 bg-gray-200 px-4 py-3 rounded-lg shadow-sm">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-[13px] text-gray-600 disabled:opacity-50 border border-gray-400 rounded bg-white hover:bg-gray-50"
          >
            Previous
          </button>
          
          <div className="flex items-center gap-4">
            <span className="text-[13px] text-gray-600">Page</span>
            <input
              type="number"
              value={currentPage}
              onChange={(e) => {
                const page = parseInt(e.target.value);
                if (page >= 1 && page <= totalPages) {
                  setCurrentPage(page);
                }
              }}
              className="w-16 px-2 py-1 border border-gray-300 rounded text-[13px] text-center"
            />
            <span className="text-[13px] text-gray-600">of {totalPages}</span>
            
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2 py-1 border border-gray-300 rounded text-[13px] bg-white"
            >
              <option value={10}>10 rows</option>
              <option value={25}>25 rows</option>
              <option value={50}>50 rows</option>
              <option value={100}>100 rows</option>
            </select>
          </div>
          
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-[13px] text-gray-600 disabled:opacity-50 border border-gray-400 rounded bg-white hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Edit Profile Panel */}
      {selectedUser && editedUser && (
        <div 
          className="fixed right-0 top-0 w-[500px] h-full bg-gray-100 border-l border-gray-300 p-6 overflow-y-auto z-50 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-white rounded-lg shadow-xl p-6">
            {/* User Info Header */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="12" r="6" fill="#94a3b8" />
                  <path d="M6 28c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="#94a3b8" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-[14px] font-semibold mb-1">Name: {selectedUser.name}</div>
                <div className="text-[13px] text-gray-600 mb-1">UserName: {selectedUser.userName}</div>
                <div className="text-[13px] text-gray-600 mb-1">
                  {selectedUser.role} in {selectedUser.team} team
                </div>
                <div className="text-[13px] text-gray-600">Hire Date: {selectedUser.hireDate}</div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-1 rounded mb-6" style={{ background: 'linear-gradient(to right, #0076CE, #0076CE)' }}></div>

            {/* Role Section */}
            <div className="mb-6">
              <div className="text-[14px] font-semibold mb-3">Role</div>
              <div className="flex gap-2 flex-wrap">
                {['Agent', 'Supervisor', 'Manager', 'Admin', 'SuperAdmin'].map((role) => (
                  <button
                    key={role}
                    onClick={() => setEditedUser({ ...editedUser, role: role as any })}
                    className={`px-4 py-1.5 rounded-full text-[13px] ${
                      editedUser.role === role
                        ? 'text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                    style={editedUser.role === role ? { backgroundColor: '#0076CE' } : {}}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Team Section */}
            <div className="mb-6">
              <div className="text-[14px] font-semibold mb-3">Team</div>
              <div className="relative mb-3">
                <input
                  type="text"
                  placeholder="Search team..."
                  value={teamSearchQuery}
                  onChange={(e) => setTeamSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2"
                  style={{ focusRingColor: '#0076CE' }}
                />
              </div>
              <div className="bg-gray-50 rounded border border-gray-300 max-h-[280px] overflow-y-auto">
                {filteredTeams.map((team) => (
                  <label
                    key={team}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0"
                  >
                    <div className="relative flex items-center justify-center">
                      <input
                        type="radio"
                        name="team"
                        checked={editedUser.team === team}
                        onChange={() => setEditedUser({ ...editedUser, team })}
                        className="appearance-none w-4 h-4 border-2 rounded-full cursor-pointer"
                        style={{ borderColor: '#0076CE' }}
                      />
                      {editedUser.team === team && (
                        <div className="absolute w-2 h-2 rounded-full pointer-events-none" style={{ backgroundColor: '#0076CE' }}></div>
                      )}
                    </div>
                    <span className="text-[13px]">{team}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Change Hire Date */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-gray-600">Change Hire Date</span>
                <input
                  type="date"
                  value={editedUser.hireDate}
                  onChange={(e) => setEditedUser({ ...editedUser, hireDate: e.target.value })}
                  className="px-3 py-1 border border-gray-300 rounded text-[13px]"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <button className="w-full py-2 text-white text-[14px] rounded hover:opacity-90" style={{ backgroundColor: '#0076CE' }}>
                Update
              </button>
              <button className="w-full py-2 text-white text-[14px] rounded hover:opacity-90" style={{ backgroundColor: '#D8282B' }}>
                Terminate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New User Modal */}
      {showNewUserModal && (
        <div 
          className="fixed inset-0 backdrop-blur-[2px] z-50"
          onClick={() => setShowNewUserModal(false)}
        >
          <div 
            className="absolute top-[80px] left-[280px] bg-white rounded-lg shadow-2xl p-6 w-[450px] border-2 border-gray-300"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[18px] font-semibold mb-6" style={{ color: '#0076CE' }}>Add New User</h2>
            
            {/* Name Field */}
            <div className="mb-4">
              <label className="block text-[13px] font-semibold mb-2">Name</label>
              <input
                type="text"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2"
                style={{ focusRingColor: '#0076CE' }}
                placeholder="Enter full name"
              />
            </div>

            {/* Email Field */}
            <div className="mb-4">
              <label className="block text-[13px] font-semibold mb-2">Email</label>
              <input
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2"
                style={{ focusRingColor: '#0076CE' }}
                placeholder="Enter email address"
              />
            </div>

            {/* Team Dropdown */}
            <div className="mb-4">
              <label className="block text-[13px] font-semibold mb-2">Team</label>
              <select
                value={newUser.team}
                onChange={(e) => setNewUser({ ...newUser, team: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2 bg-white"
                style={{ focusRingColor: '#0076CE' }}
              >
                <option value="">Select a team</option>
                {allTeamNames.map((team) => (
                  <option key={team} value={team}>{team}</option>
                ))}
              </select>
            </div>

            {/* Role Checkboxes */}
            <div className="mb-6">
              <label className="block text-[13px] font-semibold mb-3">Role</label>
              <div className="flex flex-col gap-2">
                {['Agent', 'Supervisor', 'Manager', 'Admin', 'SuperAdmin'].map((role) => (
                  <label key={role} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newUser.role === role}
                      onChange={() => setNewUser({ ...newUser, role: role as any })}
                      className="w-4 h-4 cursor-pointer"
                      style={{ accentColor: '#0076CE' }}
                    />
                    <span className="text-[13px]">{role}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button 
                onClick={() => {
                  // Add logic to save new user here
                  setShowNewUserModal(false);
                  setNewUser({ name: '', email: '', team: '', role: 'Agent' });
                }}
                className="flex-1 py-2 text-white text-[14px] rounded hover:opacity-90" 
                style={{ backgroundColor: '#0076CE' }}
              >
                Add User
              </button>
              <button 
                onClick={() => {
                  setShowNewUserModal(false);
                  setNewUser({ name: '', email: '', team: '', role: 'Agent' });
                }}
                className="flex-1 py-2 bg-gray-300 text-gray-700 text-[14px] rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Team Modal */}
      {showNewTeamModal && (
        <div 
          className="fixed inset-0 backdrop-blur-[2px] z-50"
          onClick={() => setShowNewTeamModal(false)}
        >
          <div 
            className="absolute top-[80px] left-[380px] bg-white rounded-lg shadow-2xl p-6 w-[450px] border-2 border-gray-300"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[18px] font-semibold mb-6" style={{ color: '#0076CE' }}>Add New Team</h2>
            
            {/* Team Name Field */}
            <div className="mb-4">
              <label className="block text-[13px] font-semibold mb-2">Team Name</label>
              <input
                type="text"
                value={newTeam.name}
                onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2"
                style={{ focusRingColor: '#0076CE' }}
                placeholder="Enter team name"
              />
            </div>

            {/* Manager Dropdown */}
            <div className="mb-4">
              <label className="block text-[13px] font-semibold mb-2">Manager</label>
              <select
                value={newTeam.manager}
                onChange={(e) => setNewTeam({ ...newTeam, manager: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded text-[13px] focus:outline-none focus:ring-2 bg-white"
                style={{ focusRingColor: '#0076CE' }}
              >
                <option value="">Select a manager</option>
                {managerNames.map((manager) => (
                  <option key={manager} value={manager}>{manager}</option>
                ))}
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button 
                onClick={() => {
                  // Add logic to save new team here
                  setShowNewTeamModal(false);
                  setNewTeam({ name: '', manager: '' });
                }}
                className="flex-1 py-2 text-white text-[14px] rounded hover:opacity-90" 
                style={{ backgroundColor: '#0076CE' }}
              >
                Add Team
              </button>
              <button 
                onClick={() => {
                  setShowNewTeamModal(false);
                  setNewTeam({ name: '', manager: '' });
                }}
                className="flex-1 py-2 bg-gray-300 text-gray-700 text-[14px] rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
