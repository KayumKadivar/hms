import React from 'react'
import {
  ApartmentOutlined,
  DeleteOutlined,
  EditOutlined,
  EnvironmentOutlined,
  EyeOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Alert,
  App,
  Button,
  Card,
  Descriptions,
  Form,
  Input,
  Modal,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';

const { Title, Text } = Typography;


const Patients = () => {

  const column = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 68,
    },
    {
      title: 'Patient Code',
      dataIndex: 'patient_code',
      key: 'patient_code',
      width: 130,
      render: (val) => <Tag color="blue" className="!m-0">{val}</Tag>,
    },
    {
      title: 'Name',
      key: 'name',
      render: (_, record) => (
        <Text strong>
          {`${record.first_name || ''} ${record.last_name || ''}`.trim() || '-'}
        </Text>
      ),
    },
    {
      title: 'Phone',
      dataIndex: 'primary_phone',
      key: 'primary_phone',
      width: 130,
      render: (val) => val || <Text type="secondary">-</Text>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (val) => val || <Text type="secondary">-</Text>,
    },
    {
      title: 'Gender',
      dataIndex: 'gender',
      key: 'gender',
      width: 100,
      render: (val) => (val ? <Tag className="!m-0">{val}</Tag> : <Text type="secondary">-</Text>),
    },
    {
      title: 'DOB',
      dataIndex: 'dob',
      key: 'dob',
      width: 120,
      render: (val) =>
        val ? (
          <Text type="secondary" className="text-xs whitespace-nowrap">
            {new Date(val).toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}
          </Text>
        ) : (
          <Text type="secondary">-</Text>
        ),
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
      render: (val) => val || <Text type="secondary">-</Text>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 110,
      align: 'center',
      fixed: 'right',
      render: () => (
        <Space size={2}>
          <Tooltip title="View">
            <Button type="text" size="small" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Edit">
            <Button type="text" size="small" icon={<EditOutlined className="!text-sky-500" />} />
          </Tooltip>
          <Tooltip title="Delete">
            <Button type="text" size="small" danger icon={<DeleteOutlined />} />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Card className="hms-card-elevated" bordered={false}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <div className="hms-brand-badge w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
            <ApartmentOutlined className="text-lg" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <Title level={4} className="!m-0">
                Patients
              </Title>
              <Tag color="cyan" className="!m-0">
                Total
              </Tag>
            </div>
            <Text type="secondary" className="text-xs sm:text-sm">
              Manage Patients
            </Text>
          </div>
        </div>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          // onClick={openCreateModal}
          className="self-start sm:self-auto"
        >
          Add Patients
        </Button>
      </div>
         <div className="hms-table-wrap">
         <Table
          rowKey="id"
          size="small"
          bordered
          columns={column}
          // dataSource={branches}
          // loading={loadingList}
          
        />
         </div>
    </Card>
  )
}

export default Patients