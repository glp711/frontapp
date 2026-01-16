import React, { useState } from 'react';
import { Tabs } from 'expo-router';
import { Colors } from '../../src/constants/colors';
import { CustomTabBarFAB } from '../../src/components/CustomTabBarFAB';
import { ModalCadastroNota } from '../../src/components/ModalCadastroNota';

/**
 * 🎯 LAYOUT COM TAB BAR + FAB
 * 
 * 4 tabs:
 * - Home (index)
 * - Benefícios
 * - Sorteios
 * - Perfil
 * 
 * + FAB Central para Cadastrar Nota
 */

export default function TabLayout() {
  const [modalVisible, setModalVisible] = useState(false);

  const handleFABPress = () => {
    setModalVisible(true);
  };

  return (
    <>
      <Tabs
        tabBar={(props) => (
          <CustomTabBarFAB {...props} onFABPress={handleFABPress} />
        )}
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {/* 
          ORDEM DA TAB BAR:
          1. HOME
          2. BENEFÍCIOS
          [FAB - CADASTRAR NOTA]
          3. SORTEIOS
          4. PERFIL
        */}

        {/* 1️⃣ HOME */}
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            headerTitle: 'Shopping Metrópole',
          }}
        />

        {/* 2️⃣ BENEFÍCIOS */}
        <Tabs.Screen
          name="beneficios"
          options={{
            title: 'Benefícios',
            headerTitle: 'Benefícios',
          }}
        />

        {/* 3️⃣ SORTEIOS */}
        <Tabs.Screen
          name="sorteios"
          options={{
            title: 'Sorteios',
            headerTitle: 'Sorteios',
          }}
        />

        {/* 4️⃣ PERFIL */}
        <Tabs.Screen
          name="perfil"
          options={{
            title: 'Perfil',
            headerTitle: 'Meu Perfil',
          }}
        />

        {/* ============================================ */}
        {/* TELAS OCULTAS (não aparecem na tab bar)     */}
        {/* ============================================ */}

        {/* NOTAS - Acesso via FAB */}
        <Tabs.Screen
          name="notas"
          options={{
            href: null,
            title: 'Cadastrar Nota',
            headerTitle: 'Cadastrar Nota Fiscal',
          }}
        />

        {/* CONFIGURAÇÕES - Acesso via Perfil */}
        <Tabs.Screen
          name="configuracoes"
          options={{
            href: null,
            title: 'Configurações',
            headerTitle: 'Configurações',
          }}
        />

        {/* SORTEIO DETALHES */}
        <Tabs.Screen
          name="sorteio-detalhes/[id]"
          options={{
            href: null,
            title: 'Detalhes do Sorteio',
            headerTitle: 'Detalhes do Sorteio',
          }}
        />

        {/* MINHAS PARTICIPAÇÕES - Removida da tab bar */}
        {/* Agora é uma aba dentro de sorteios.tsx */}
        <Tabs.Screen
          name="minhas-participacoes"
          options={{
            href: null,
            title: 'Minhas Participações',
            headerTitle: 'Minhas Participações',
          }}
        />

        {/* TESTE UX */}
        <Tabs.Screen
          name="teste-ux"
          options={{
            href: null,
            title: 'Teste UX',
            headerTitle: '🧪 Teste de UX',
          }}
        />
      </Tabs>

      {/* Modal de Cadastro de Nota */}
      <ModalCadastroNota
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
}