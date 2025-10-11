import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import LanguageSwitcher from './LanguageSwitcher';

const LanguageDemo = () => {
  const { t } = useTranslation();
  
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">
          {t('navigation.dashboard')} - {language.toUpperCase()}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {t('common.loading')}
          </p>
          <p className="text-sm text-muted-foreground">
          </p>
        </div>
        
        <div className="flex justify-center">
          <LanguageSwitcher />
        </div>
        
        <div className="space-y-2">
          <Button className="w-full">
            {t('common.save')}
          </Button>
          <Button variant="outline" className="w-full">
            {t('common.cancel')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default LanguageDemo;

