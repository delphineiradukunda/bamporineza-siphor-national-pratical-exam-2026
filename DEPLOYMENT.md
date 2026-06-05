# 🚀 Deployment Guide

## Local Development Setup

### Prerequisites
- Node.js (v16+)
- MySQL (v8.0+)
- Git

### Quick Setup Commands
```bash
# Clone repository
git clone https://github.com/delphine/drocella-uwayesu-national-pratical-exam-2026.git
cd drocella-uwayesu-national-pratical-exam-2026

# Database setup
mysql -u root -p < database_setup.sql

# Backend setup
cd backend
npm install
cp .env.example .env  # Configure your database credentials
npm run dev

# Frontend setup (new terminal)
cd frontend
npm install
npm run dev
```

### Access URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api

## Production Deployment

### Backend (Node.js/Express)

#### Option 1: Heroku Deployment
```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create sms-backend-delphine

# Set environment variables
heroku config:set DB_HOST=your_db_host
heroku config:set DB_USER=your_db_user
heroku config:set DB_PASSWORD=your_db_password
heroku config:set DB_NAME=SMS
heroku config:set JWT_SECRET=your_jwt_secret

# Deploy
git subtree push --prefix backend heroku main
```

#### Option 2: Railway Deployment
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway link
railway up
```

### Frontend (React)

#### Option 1: Vercel Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy frontend
cd frontend
vercel --prod
```

#### Option 2: Netlify Deployment
```bash
# Build the project
cd frontend
npm run build

# Deploy to Netlify (drag & drop build folder)
# Or use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Database (MySQL)

#### Option 1: PlanetScale (Serverless MySQL)
1. Create account at https://planetscale.com
2. Create database
3. Get connection string
4. Update backend environment variables

#### Option 2: Railway MySQL
1. Add MySQL service in Railway
2. Get connection details
3. Update backend environment variables

#### Option 3: AWS RDS
1. Create RDS MySQL instance
2. Configure security groups
3. Update connection string

## Environment Variables

### Backend (.env)
```
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=SMS
JWT_SECRET=your_very_secure_jwt_secret_here
PORT=3001
NODE_ENV=production
```

### Frontend (.env)
```
REACT_APP_API_URL=https://your-backend-url.com/api
```

## Security Considerations

### Production Checklist
- [ ] Use strong JWT secret
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Use environment variables
- [ ] Set up database backups
- [ ] Enable rate limiting
- [ ] Use secure database passwords
- [ ] Enable SQL query logging

### CORS Configuration
```javascript
// In server.js
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://your-frontend-domain.com' 
    : 'http://localhost:3000',
  credentials: true
}));
```

## Monitoring & Maintenance

### Health Checks
```javascript
// Add to server.js
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

### Database Backup
```bash
# Automated backup script
mysqldump -u username -p SMS > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Logging
```bash
# PM2 for process management
npm install -g pm2
pm2 start server.js --name "sms-backend"
pm2 logs sms-backend
```

## Performance Optimization

### Frontend Optimization
- Code splitting with React.lazy()
- Image optimization
- Bundle analysis with webpack-bundle-analyzer
- Service worker for caching

### Backend Optimization  
- Database connection pooling
- Query optimization with indexes
- Response caching
- API rate limiting

### Database Optimization
```sql
-- Add indexes for better performance
CREATE INDEX idx_stockin_date ON StockIn(StockInDate);
CREATE INDEX idx_stockout_date ON StockOut(StockOutDate);
CREATE INDEX idx_item_search ON StockIn(ItemName, SupplierName);
```

## Troubleshooting

### Common Deployment Issues

1. **Environment Variables Not Set**
   ```bash
   # Check all variables are set
   printenv | grep DB_
   ```

2. **Database Connection Timeout**
   - Check firewall settings
   - Verify database host accessibility
   - Test connection with mysql client

3. **CORS Errors in Production**
   - Update CORS origin to production domain
   - Check protocol (http vs https)

4. **Build Failures**
   ```bash
   # Clear cache and rebuild
   npm run build -- --verbose
   ```

## Support & Documentation

- 📧 Support: Create GitHub issue
- 📚 API Docs: /docs endpoint when deployed
- 🔧 Status Page: /health endpoint

## Version History

- **v1.0.0** - Initial release with core functionality
- **v1.1.0** - Added PDF reports and enhanced UI
- **v1.2.0** - Performance improvements and security updates